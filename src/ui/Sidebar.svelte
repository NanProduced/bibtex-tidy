<script lang="ts">
import { createEventDispatcher } from "svelte";
import type { BibTeXTidyResult } from "../index.ts";
import type { OptionsNormalized } from "../optionUtils.ts";
import CleanupOptions from "./CleanupOptions.svelte";
import Cli from "./Cli.svelte";
import DuplicateOptions from "./DuplicateOptions.svelte";
import Feedback from "./Feedback.svelte";
import IndentOptions from "./IndentOptions.svelte";
import SortingOptions from "./SortingOptions.svelte";
import ValueOptions from "./ValueOptions.svelte";
import WhitespaceOptions from "./WhitespaceOptions.svelte";
import { locale, toggleLocale } from "./i18n.ts";

export let status:
	| { status: "success"; result: BibTeXTidyResult }
	| { status: "error"; error: unknown }
	| undefined;
export let running: boolean;
export let options: OptionsNormalized;
export let canUndo: boolean;
export let entriesBefore: number | undefined = undefined;

let dispatch = createEventDispatcher<{ tidy: undefined; undo: undefined }>();

function handleToggleLocale() {
	toggleLocale();
}
</script>

<aside id="sidebar">
	<form on:submit={() => false}>
		<header class="intro">
			<div class="header-row">
				<h1>{$locale === 'zh' ? 'BibTeX 整理工具' : 'BibTeX Tidy'}</h1>
				<button type="button" class="btn lang-toggle" on:click={handleToggleLocale}>
					🌐 {$locale === 'zh' ? 'EN' : '中文'}
				</button>
			</div>
			<p>
				{$locale === 'zh' ? '此工具通过修复不一致的空白、移除重复项、删除不需要的字段以及对条目排序来整理 BibTeX 文件。' : 'This tool tidies bibtex files by fixing inconsistent whitespace, removing duplicates, removing unwanted fields, and sorting entries.'}
			</p>
			<p>
				<a class="btn" href="https://github.com/FlamingTempura/bibtex-tidy">
					Github
				</a>
				<a
					class="btn"
					href="https://github.com/FlamingTempura/bibtex-tidy/issues"
				>
					{$locale === 'zh' ? '报告问题' : 'Report a bug'}
				</a>
			</p>
		</header>

		<IndentOptions bind:options />
		<WhitespaceOptions bind:options />
		<ValueOptions bind:options />
		<SortingOptions bind:options />
		<DuplicateOptions bind:options />
		<CleanupOptions bind:options />
		<Cli {options} />
	</form>

	<div class="run">
		{#if status}
			<Feedback {options} {status} {entriesBefore} />
		{/if}
		<div class="button-row">
			<button id="tidy" disabled={running} on:click={() => dispatch('tidy')}>
				{$locale === 'zh' ? '整理' : 'Tidy'}
			</button>
			{#if canUndo}
				<button id="undo" on:click={() => dispatch('undo')}>
					{$locale === 'zh' ? '撤销' : 'Undo'}
				</button>
			{/if}
		</div>
	</div>
</aside>

<style>
	#sidebar {
		flex: 0 0 400px;
		border-left: 1px solid var(--border-color);
		display: flex;
		flex-direction: column;
		scrollbar-gutter: stable;
	}
	#sidebar form {
		flex: 1 1 auto;
		padding: 20px;
		overflow: auto;
	}
	#sidebar h1 {
		font: var(--sans-h1);
		color: var(--header-fg);
		margin: 0 0 16px 0;
		padding: 0;
	}
	.header-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 16px;
	}
	.header-row h1 {
		margin: 0;
	}
	.lang-toggle {
		font-size: 12px;
		padding: 3px 8px;
	}
	.intro {
		margin-bottom: 20px;
	}
	#sidebar .run {
		flex: 0 0 auto;
		padding: 20px;
		border-top: 1px solid var(--border-color);
	}
	.button-row {
		display: flex;
		gap: 8px;
	}
	#sidebar #tidy {
		background: var(--light-blue);
		border: 0;
		color: var(--main-bg);
		font: var(--sans-h1);
		font-size: 15px;
		height: 36px;
		flex: 1;
		border-radius: 3px;
		position: relative;
	}
	#sidebar #undo {
		background: var(--dark5);
		border: 0;
		color: var(--light2);
		font: var(--sans-h1);
		font-size: 15px;
		height: 36px;
		flex: 0 0 auto;
		padding: 0 16px;
		border-radius: 3px;
	}
	#sidebar #undo:hover {
		background: var(--dark7);
	}
	#sidebar #tidy[disabled] {
		background: var(--dark-gray);
		color: transparent;
		position: relative;
	}
	#sidebar #tidy[disabled]:after {
		animation: pulse 0.9s infinite linear;
		animation-delay: -0.45s;
		background: #fff;
		border-radius: 50%;
		content: '';
		height: 20px;
		left: 160px;
		position: absolute;
		top: 8px;
		width: 20px;
	}

	#sidebar :global(code) {
		font-size: 0.9em;
		border: 1px solid rgba(255, 255, 255, 0.2);
		background: rgba(0, 0, 0, 0.1);
		color: var(--light-gray);
		padding: 1px 4px;
		border-radius: 3px;
	}

	@keyframes pulse {
		0% {
			transform: translateX(-80px) scale(0);
		}
		35% {
			transform: translateX(-40px) scale(0.85);
		}
		50% {
			transform: translateX(0px) scale(1);
		}
		65% {
			transform: translateX(40px) scale(0.85);
		}
		100% {
			transform: translateX(80px) scale(0);
		}
	}
</style>
