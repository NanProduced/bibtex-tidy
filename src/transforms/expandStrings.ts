import type { ASTProxy } from "../ASTProxy.ts";
import { LiteralNode } from "../parsers/bibtexParser.ts";
import type {
	BlockNode,
	BracedNode,
	ConcatNode,
	FieldNode,
	QuotedNode,
	RootNode,
	StringNode,
} from "../parsers/bibtexParser.ts";
import type { Transform, Warning } from "../types.ts";

type StringValuePart = {
	type: "literal" | "braced" | "quoted";
	value: string;
};

type StringMacro = {
	name: string;
	parts: StringValuePart[];
};

const MONTH_CONSTANTS = new Set([
	"jan",
	"feb",
	"mar",
	"apr",
	"may",
	"jun",
	"jul",
	"aug",
	"sep",
	"oct",
	"nov",
	"dec",
]);

export function createExpandStringsTransform(
	removeStrings: boolean,
): Transform {
	return {
		name: "expand-strings",
		dependencies: [],
		apply: (astProxy) => {
			const warnings: Warning[] = [];
			const root = astProxy.root();

			const stringMacros = parseStringMacros(root);
			const macroMap = new Map<string, StringValuePart[]>();
			for (const macro of stringMacros) {
				macroMap.set(macro.name.toLowerCase(), macro.parts);
			}

			const expandedCache = new Map<string, StringValuePart[]>();
			const visited = new Set<string>();

			for (const field of astProxy.fields()) {
				const result = expandFieldValue(
					field,
					macroMap,
					expandedCache,
					visited,
					warnings,
				);
				if (result.modified) {
					astProxy.invalidateField(field);
				}
			}

			if (removeStrings) {
				removeStringBlocks(root);
			}

			return warnings.length > 0 ? warnings : undefined;
		},
	};
}

function parseStringMacros(root: RootNode): StringMacro[] {
	const macros: StringMacro[] = [];

	for (const child of root.children) {
		if (child.type === "block" && child.block?.type === "string") {
			const stringNode = child.block as StringNode;
			const macro = parseStringNode(stringNode);
			if (macro) {
				macros.push(macro);
			}
		}
	}

	return macros;
}

function parseStringNode(stringNode: StringNode): StringMacro | undefined {
	const raw = stringNode.raw;

	const nameMatch = raw.match(/@string\s*[\{(]\s*([a-zA-Z0-9_]+)\s*=/i);
	if (!nameMatch || nameMatch[1] === undefined) return undefined;

	const name = nameMatch[1];
	const matchIndex = nameMatch.index ?? 0;
	const afterEquals = raw.slice(matchIndex + nameMatch[0].length);
	const parts = parseStringValue(afterEquals);

	return { name, parts };
}

function parseStringValue(input: string): StringValuePart[] {
	const parts: StringValuePart[] = [];
	let i = 0;

	const skipWhitespace = () => {
		while (i < input.length) {
			const char = input[i];
			if (char === undefined || !/\s/.test(char)) break;
			i++;
		}
	};

	while (i < input.length) {
		skipWhitespace();

		if (i >= input.length) break;

		const char = input[i];
		if (char === undefined) break;

		if (char === "{") {
			const result = parseBraced(input, i);
			parts.push({ type: "braced", value: result.value });
			i = result.end;
		} else if (char === '"') {
			const result = parseQuoted(input, i);
			parts.push({ type: "quoted", value: result.value });
			i = result.end;
		} else if (/[a-zA-Z0-9_]/.test(char)) {
			const start = i;
			while (i < input.length) {
				const c = input[i];
				if (c === undefined || !/[a-zA-Z0-9_]/.test(c)) break;
				i++;
			}
			const value = input.slice(start, i);
			if (value) {
				parts.push({ type: "literal", value });
			}
		} else if (char === "#") {
			i++;
			continue;
		} else if (char === "}" || char === ")") {
			break;
		} else {
			i++;
		}
	}

	return parts;
}

function parseBraced(
	input: string,
	start: number,
): { value: string; end: number } {
	let depth = 0;
	let i = start;
	let value = "";

	while (i < input.length) {
		if (input[i] === "{") {
			if (depth > 0) value += input[i];
			depth++;
		} else if (input[i] === "}") {
			depth--;
			if (depth === 0) {
				i++;
				break;
			}
			value += input[i];
		} else {
			value += input[i];
		}
		i++;
	}

	return { value, end: i };
}

function parseQuoted(
	input: string,
	start: number,
): { value: string; end: number } {
	let i = start + 1;
	let value = "";
	let braceDepth = 0;

	while (i < input.length) {
		if (input[i] === "{") {
			braceDepth++;
			value += input[i];
		} else if (input[i] === "}") {
			braceDepth--;
			value += input[i];
		} else if (input[i] === '"' && braceDepth === 0) {
			i++;
			break;
		} else {
			value += input[i];
		}
		i++;
	}

	return { value, end: i };
}

function expandFieldValue(
	field: FieldNode,
	macroMap: Map<string, StringValuePart[]>,
	expandedCache: Map<string, StringValuePart[]>,
	visited: Set<string>,
	warnings: Warning[],
): { modified: boolean } {
	const originalConcat = field.value.concat;
	const newParts: (BracedNode | QuotedNode | LiteralNode)[] = [];
	let modified = false;

	for (const node of originalConcat) {
		if (node.type === "literal") {
			const macroName = node.value.toLowerCase();

			if (MONTH_CONSTANTS.has(macroName)) {
				newParts.push(node);
				continue;
			}

			const macroParts = macroMap.get(macroName);
			if (macroParts) {
				const expanded = expandMacro(
					macroName,
					macroMap,
					expandedCache,
					new Set(visited),
					warnings,
				);
				for (const part of expanded) {
					newParts.push(createNodeFromPart(part, field.value));
				}
				modified = true;
			} else {
				newParts.push(node);
			}
		} else {
			newParts.push(node);
		}
	}

	if (modified) {
		const merged = mergeAdjacentSameTypeNodes(newParts, field.value);
		field.value.concat = merged;
	}

	return { modified };
}

function expandMacro(
	macroName: string,
	macroMap: Map<string, StringValuePart[]>,
	expandedCache: Map<string, StringValuePart[]>,
	visited: Set<string>,
	warnings: Warning[],
): StringValuePart[] {
	const lowerName = macroName.toLowerCase();

	if (MONTH_CONSTANTS.has(lowerName)) {
		return [{ type: "literal", value: macroName }];
	}

	if (expandedCache.has(lowerName)) {
		return expandedCache.get(lowerName)!;
	}

	if (visited.has(lowerName)) {
		warnings.push({
			code: "STRING_CYCLE",
			message: `Circular reference detected in @string macro: ${macroName}`,
		});
		return [{ type: "literal", value: macroName }];
	}

	visited.add(lowerName);

	const macroParts = macroMap.get(lowerName);
	if (!macroParts) {
		return [{ type: "literal", value: macroName }];
	}

	const result: StringValuePart[] = [];

	for (const part of macroParts) {
		if (part.type === "literal") {
			const subMacroName = part.value.toLowerCase();
			const subMacro = macroMap.get(subMacroName);
			if (subMacro) {
				const expanded = expandMacro(
					part.value,
					macroMap,
					expandedCache,
					new Set(visited),
					warnings,
				);
				result.push(...expanded);
			} else if (MONTH_CONSTANTS.has(subMacroName)) {
				result.push(part);
			} else {
				result.push(part);
			}
		} else {
			result.push(part);
		}
	}

	expandedCache.set(lowerName, result);
	return result;
}

function createNodeFromPart(
	part: StringValuePart,
	parent: ConcatNode,
): BracedNode | QuotedNode | LiteralNode {
	switch (part.type) {
		case "braced":
			return {
				type: "braced",
				value: part.value,
				depth: 0,
				parent,
			} as BracedNode;
		case "quoted":
			return {
				type: "quoted",
				value: part.value,
				depth: 0,
				parent,
			} as QuotedNode;
		case "literal":
			return new LiteralNode(parent, part.value);
	}
}

function mergeAdjacentSameTypeNodes(
	nodes: (BracedNode | QuotedNode | LiteralNode)[],
	parent: ConcatNode,
): (BracedNode | QuotedNode | LiteralNode)[] {
	if (nodes.length <= 1) return nodes;

	const result: (BracedNode | QuotedNode | LiteralNode)[] = [];
	let currentGroup: (BracedNode | QuotedNode | LiteralNode)[] = [];

	for (const node of nodes) {
		if (currentGroup.length === 0) {
			currentGroup.push(node);
		} else {
			const lastNode = currentGroup[currentGroup.length - 1];
			if (!lastNode) {
				currentGroup.push(node);
				continue;
			}

			const lastType = lastNode.type;
			const currentType = node.type;

			if (
				(lastType === "braced" && currentType === "braced") ||
				(lastType === "quoted" && currentType === "quoted")
			) {
				currentGroup.push(node);
			} else if (
				(lastType === "braced" || lastType === "quoted") &&
				(currentType === "braced" || currentType === "quoted")
			) {
				currentGroup.push(node);
			} else {
				flushGroup();
				currentGroup = [node];
			}
		}
	}

	flushGroup();

	function flushGroup() {
		if (currentGroup.length === 0) return;

		if (currentGroup.length === 1) {
			const firstNode = currentGroup[0];
			if (firstNode) {
				result.push(firstNode);
			}
			currentGroup = [];
			return;
		}

		const hasBraced = currentGroup.some((n) => n.type === "braced");
		const hasQuoted = currentGroup.some((n) => n.type === "quoted");

		if (hasBraced && hasQuoted) {
			const mergedValue = currentGroup.map((n) => n.value).join("");
			result.push({
				type: "braced",
				value: mergedValue,
				depth: 0,
				parent,
			} as BracedNode);
		} else if (hasBraced) {
			const mergedValue = currentGroup.map((n) => n.value).join("");
			result.push({
				type: "braced",
				value: mergedValue,
				depth: 0,
				parent,
			} as BracedNode);
		} else if (hasQuoted) {
			const mergedValue = currentGroup.map((n) => n.value).join("");
			result.push({
				type: "quoted",
				value: mergedValue,
				depth: 0,
				parent,
			} as QuotedNode);
		} else {
			result.push(...currentGroup);
		}

		currentGroup = [];
	}

	return result;
}

function removeStringBlocks(root: RootNode): void {
	root.children = root.children.filter((child) => {
		if (child.type === "block" && child.block?.type === "string") {
			return false;
		}
		return true;
	});
}
