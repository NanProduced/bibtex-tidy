import { strictEqual } from "node:assert";
import test from "node:test";
import { tidy } from "../../bibtex-tidy.js";

test("expand-strings: basic @string expansion", () => {
	const input = `
@string{journal1 = "Journal of Tea"}

@article{foo,
	journal = journal1
}
`;

	const result1 = tidy(input, {});
	const result2 = tidy(input, { expandStrings: true });

	strictEqual(
		result1.bibtex.includes("journal       = journal1"),
		true,
		"Without --expand-strings, macro reference should remain",
	);

	strictEqual(
		result2.bibtex.includes("Journal of Tea"),
		true,
		"With --expand-strings, @string macro should be expanded",
	);

	strictEqual(
		result2.bibtex.includes("journal       = journal1"),
		false,
		"Macro reference in field should be replaced",
	);
});

test("expand-strings: # concatenation should be merged", () => {
	const input = `
@string{foo = "Hello"}
@string{bar = "World"}

@article{test,
	title = foo # " " # bar
}
`;

	const result = tidy(input, { expandStrings: true });

	strictEqual(
		result.bibtex.includes("Hello World"),
		true,
		"# concatenation should be merged into single string",
	);
});

test("expand-strings: month constants (jan-dec) should not be expanded", () => {
	const input = `
@article{test,
	month = jan
}
`;

	const result = tidy(input, { expandStrings: true });

	strictEqual(
		result.bibtex.includes("month") && result.bibtex.includes("jan"),
		true,
		"Month constants should not be expanded",
	);
});

test("expand-strings: nested @string macros", () => {
	const input = `
@string{base = "Base"}
@string{extended = base # " Extended"}

@article{test,
	title = extended
}
`;

	const result = tidy(input, { expandStrings: true });

	strictEqual(
		result.bibtex.includes("Base Extended"),
		true,
		"Nested @string macros should be expanded",
	);
});

test("expand-strings: --remove-strings should remove @string blocks", () => {
	const input = `
@string{journal1 = "Journal of Tea"}

@article{foo,
	journal = journal1
}
`;

	const result = tidy(input, { expandStrings: true, removeStrings: true });

	strictEqual(
		result.bibtex.includes("@string"),
		false,
		"@string blocks should be removed when --remove-strings is used",
	);
});

test("expand-strings: circular reference should produce warning", () => {
	const input = `
@string{a = b}
@string{b = a}

@article{test,
	title = a
}
`;

	const result = tidy(input, { expandStrings: true });

	const cycleWarning = result.warnings.find((w) => w.code === "STRING_CYCLE");
	strictEqual(
		cycleWarning !== undefined,
		true,
		"Circular reference should produce STRING_CYCLE warning",
	);
});

test("expand-strings: mixed braced and quoted values should be merged", () => {
	const input = `
@string{part1 = {First}}
@string{part2 = "Second"}

@article{test,
	title = part1 # part2
}
`;

	const result = tidy(input, { expandStrings: true });

	strictEqual(
		result.bibtex.includes("FirstSecond"),
		true,
		"Mixed braced and quoted values should be merged",
	);
});

test("expand-strings: without --expand-strings, macros should not be expanded", () => {
	const input = `
@string{journal1 = "Journal of Tea"}

@article{foo,
	journal = journal1
}
`;

	const result = tidy(input, {});

	strictEqual(
		result.bibtex.includes("journal = journal1") ||
			result.bibtex.includes("journal       = journal1"),
		true,
		"Without --expand-strings, macros should remain unchanged",
	);
});

test("expand-strings: literal values without @string definition remain unchanged", () => {
	const input = `
@article{test,
	howpublished = {Presentation},
	note = "Invited Talk"
}
`;

	const result = tidy(input, { expandStrings: true });

	strictEqual(
		result.bibtex.includes("Presentation"),
		true,
		"Braced values should remain unchanged",
	);
	strictEqual(
		result.bibtex.includes("Invited Talk"),
		true,
		"Quoted values should remain unchanged",
	);
});
