import { writable, derived } from "svelte/store";

export type Locale = "en" | "zh";

export const locale = writable<Locale>("zh");

const translations: Record<Locale, Record<string, string>> = {
	en: {
		"app.title": "BibTeX Tidy",
		"app.description": "This tool tidies bibtex files by fixing inconsistent whitespace, removing duplicates, removing unwanted fields, and sorting entries.",
		"app.github": "Github",
		"app.reportBug": "Report a bug",
		"app.tidy": "Tidy",
		"app.undo": "Undo",
		"app.langSwitch": "中文",

		"indent.title": "Indent",
		"indent.tabs": "Indent with tabs",
		"indent.spaces": "Indent with spaces",
		"indent.spacesLabel": "Spaces:",

		"whitespace.title": "Whitespace",
		"whitespace.column": "Column:",

		"values.title": "Values",
		"values.enclosingBracesFields": "Fields to enclose in double braces:",
		"values.spaceDelimited": "Space delimited, e.g:",
		"values.removeBracesFields": "Remove braces from values of these fields:",
		"values.maxAuthorsLabel": "Maximum number of authors:",
		"values.maxAuthorsHint": 'Author lists longer than this will be truncated to "and others".',

		"sorting.title": "Sorting",
		"sorting.sortBy": "Fields to sort by:",
		"sorting.sortByHint": "Space delimited, e.g: <code>key type publisher author</code>. For descending order, prefix the field name with a dash, e.g. <code>-year author</code>.",
		"sorting.sortByExtra": "In addition to field names, you can use <code>key</code> to sort by citation key, <code>type</code> to sort by entry type (@article, @misc, etc), and <code>special</code> to sort special entries (@string, @preamble, @xdata, and @set) to the top.",
		"sorting.fieldOrder": "Field order:",
		"sorting.fieldOrderHint": "Space delimited, e.g: <code>title author year</code>",

		"duplicates.title": "Duplicates",
		"duplicates.whatToCheck": "What to check:",
		"duplicates.matchingKeys": "Matching Keys",
		"duplicates.matchingDois": "Matching DOIs",
		"duplicates.similarAuthorTitle": "Similar author and title",
		"duplicates.similarAbstracts": "Similar abstracts",
		"duplicates.combine": "Combine",
		"duplicates.combineDesc": "Keep original entry and merge in fields of duplicates if they do not already exist",
		"duplicates.overwrite": "Overwrite",
		"duplicates.overwriteDesc": "Keep original entry and merge in fields of duplicates, overwriting existing fields if they exist",
		"duplicates.first": "First",
		"duplicates.firstDesc": "Only keep the original entry",
		"duplicates.last": "Last",
		"duplicates.lastDesc": "Only keep the last found duplicate",

		"cleanup.title": "Clean up",
		"cleanup.fieldsToOmit": "Fields to omit:",
		"cleanup.omitPlaceholder": "e.g. abstract keywords",
		"cleanup.omitHint": "Space delimited, e.g: <code>id type publisher author</code>",
		"cleanup.template": "Template:",
		"cleanup.templateDoc": "Template documentation",

		"cli.title": "CLI",
		"cli.hint": "To run this configuration on the command line:",

		"feedback.successful": "Successful!",
		"feedback.tidiedEntries": "Tidied {n} entries.",
		"feedback.noDuplicates": "No duplicates",
		"feedback.duplicate": "duplicate",
		"feedback.duplicates": "duplicates",
		"feedback.merged": "merged",
		"feedback.found": "found",
		"feedback.bibtexProblem": "There's a problem with the bibtex",
		"feedback.onLine": "on line",
		"feedback.column": "column",
		"feedback.unexpected": "Unexpected",
		"feedback.in": "in",
		"feedback.unknownError": "Unknown error:",
		"feedback.probablyBug": "This is probably a bug.",

		"copy.copy": "Copy",
		"copy.copied": "Copied!",
		"copy.copyBibtex": "Copy bibtex",
		"copy.failed": "Failed to copy",

		"editor.ariaLabel": "BibTeX Editor",
		"editor.syntaxError": "Syntax Error",

		"default.hint": "Click Tidy to clean up the entries below",

		"diff.title": "Changes",
		"diff.accept": "Accept",
		"diff.reject": "Reject",
		"diff.added": "added",
		"diff.removed": "removed",
		"diff.changed": "changed",

		"testCase.title": "Load Example",
		"testCase.default": "Default Example",
		"testCase.duplicates": "Duplicate Entries",
		"testCase.messy": "Messy Format",
		"testCase.emptyFields": "Empty Fields",
		"testCase.specialChars": "Special Characters",

		"stats.entriesBefore": "Entries (before)",
		"stats.entriesAfter": "Entries (after)",
		"stats.duplicatesFound": "Duplicates found",
		"stats.warnings": "Warnings",
	},
	zh: {
		"app.title": "BibTeX 整理工具",
		"app.description": "此工具通过修复不一致的空白、移除重复项、删除不需要的字段以及对条目排序来整理 BibTeX 文件。",
		"app.github": "Github",
		"app.reportBug": "报告问题",
		"app.tidy": "整理",
		"app.undo": "撤销",
		"app.langSwitch": "EN",

		"indent.title": "缩进",
		"indent.tabs": "使用制表符缩进",
		"indent.spaces": "使用空格缩进",
		"indent.spacesLabel": "空格数：",

		"whitespace.title": "空白",
		"whitespace.column": "列号：",

		"values.title": "值",
		"values.enclosingBracesFields": "用双花括号包裹的字段：",
		"values.spaceDelimited": "空格分隔，例如：",
		"values.removeBracesFields": "移除这些字段值中的花括号：",
		"values.maxAuthorsLabel": "最大作者数：",
		"values.maxAuthorsHint": "超过此数量的作者列表将被截断为 \"and others\"。",

		"sorting.title": "排序",
		"sorting.sortBy": "排序字段：",
		"sorting.sortByHint": "空格分隔，例如：<code>key type publisher author</code>。降序排列请在字段名前加短横线，例如 <code>-year author</code>。",
		"sorting.sortByExtra": "除字段名外，还可以使用 <code>key</code> 按引用键排序，<code>type</code> 按条目类型排序（@article、@misc 等），<code>special</code> 将特殊条目（@string、@preamble、@xdata 和 @set）排到最前面。",
		"sorting.fieldOrder": "字段顺序：",
		"sorting.fieldOrderHint": "空格分隔，例如：<code>title author year</code>",

		"duplicates.title": "重复项",
		"duplicates.whatToCheck": "检查内容：",
		"duplicates.matchingKeys": "匹配的键",
		"duplicates.matchingDois": "匹配的 DOI",
		"duplicates.similarAuthorTitle": "相似的作者和标题",
		"duplicates.similarAbstracts": "相似的摘要",
		"duplicates.combine": "合并",
		"duplicates.combineDesc": "保留原始条目，合并不存在的重复字段",
		"duplicates.overwrite": "覆盖",
		"duplicates.overwriteDesc": "保留原始条目，合并并覆盖已存在的重复字段",
		"duplicates.first": "保留首个",
		"duplicates.firstDesc": "仅保留原始条目",
		"duplicates.last": "保留末个",
		"duplicates.lastDesc": "仅保留最后找到的重复项",

		"cleanup.title": "清理",
		"cleanup.fieldsToOmit": "要移除的字段：",
		"cleanup.omitPlaceholder": "例如 abstract keywords",
		"cleanup.omitHint": "空格分隔，例如：<code>id type publisher author</code>",
		"cleanup.template": "模板：",
		"cleanup.templateDoc": "模板文档",

		"cli.title": "命令行",
		"cli.hint": "在命令行运行此配置：",

		"feedback.successful": "整理成功！",
		"feedback.tidiedEntries": "已整理 {n} 个条目。",
		"feedback.noDuplicates": "无重复项",
		"feedback.duplicate": "个重复项",
		"feedback.duplicates": "个重复项",
		"feedback.merged": "已合并",
		"feedback.found": "已发现",
		"feedback.bibtexProblem": "BibTeX 存在问题",
		"feedback.onLine": "第",
		"feedback.column": "列",
		"feedback.unexpected": "意外字符",
		"feedback.in": "在",
		"feedback.unknownError": "未知错误：",
		"feedback.probablyBug": "这可能是一个 Bug。",

		"copy.copy": "复制",
		"copy.copied": "已复制！",
		"copy.copyBibtex": "复制 BibTeX",
		"copy.failed": "复制失败",

		"editor.ariaLabel": "BibTeX 编辑器",
		"editor.syntaxError": "语法错误",

		"default.hint": "点击\u201C整理\u201D按钮清理以下条目",

		"diff.title": "变更对比",
		"diff.accept": "接受结果",
		"diff.reject": "放弃结果",
		"diff.added": "行新增",
		"diff.removed": "行删除",
		"diff.changed": "行修改",

		"testCase.title": "加载示例",
		"testCase.default": "默认示例",
		"testCase.duplicates": "重复条目",
		"testCase.messy": "格式混乱",
		"testCase.emptyFields": "空字段",
		"testCase.specialChars": "特殊字符",

		"stats.entriesBefore": "条目数（整理前）",
		"stats.entriesAfter": "条目数（整理后）",
		"stats.duplicatesFound": "发现重复项",
		"stats.warnings": "警告数",
	},
};

const optionTitles: Record<Locale, Record<string, string>> = {
	en: {
		align: "Align values",
		wrap: "Wrap values",
		blankLines: "Insert blank lines",
		curly: "Enclose values in braces",
		enclosingBraces: "Enclose values in double braces",
		removeBraces: "Remove braces",
		stripEnclosingBraces: "Strip double-braced values",
		numeric: "Use numeric values where possible",
		months: "Abbreviate months",
		dropAllCaps: "Drop all caps",
		escape: "Escape special characters",
		encodeUrls: "Encode URLs",
		removeEmptyFields: "Remove empty fields",
		removeDuplicateFields: "Remove duplicate fields",
		maxAuthors: "Maximum authors",
		sort: "Sort bibliography entries",
		sortFields: "Sort fields",
		duplicates: "Check for duplicates",
		merge: "Merge duplicate entries",
		omit: "Remove fields",
		stripComments: "Remove comments",
		tidyComments: "Tidy comments",
		lowercase: "Lowercase fields",
		generateKeys: "Generate citation keys [Experimental]",
		trailingCommas: "Trailing commas",
	},
	zh: {
		align: "对齐值",
		wrap: "换行",
		blankLines: "插入空行",
		curly: "用花括号包裹值",
		enclosingBraces: "用双花括号包裹值",
		removeBraces: "移除花括号",
		stripEnclosingBraces: "去除双层花括号",
		numeric: "尽可能使用数值",
		months: "缩写月份",
		dropAllCaps: "全大写转标题大小写",
		escape: "转义特殊字符",
		encodeUrls: "编码 URL",
		removeEmptyFields: "移除空字段",
		removeDuplicateFields: "移除重复字段",
		maxAuthors: "最大作者数",
		sort: "排序参考文献条目",
		sortFields: "排序字段",
		duplicates: "检查重复项",
		merge: "合并重复条目",
		omit: "移除字段",
		stripComments: "移除注释",
		tidyComments: "整理注释",
		lowercase: "字段小写",
		generateKeys: "生成引用键 [实验性]",
		trailingCommas: "末尾逗号",
	},
};

export const t = derived(locale, ($locale) => (key: string): string => {
	return translations[$locale][key] ?? translations.en[key] ?? key;
});

export const tOpt = derived(locale, ($locale) => (optionKey: string): string => {
	return optionTitles[$locale][optionKey] ?? optionTitles.en[optionKey] ?? optionKey;
});

export function toggleLocale(): Locale {
	let newLocale: Locale = "zh";
	locale.update((l) => {
		newLocale = l === "zh" ? "en" : "zh";
		return newLocale;
	});
	return newLocale;
}
