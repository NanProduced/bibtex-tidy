<script lang="ts">
import { BibTeXSyntaxError } from "../parsers/bibtexParser.ts";
import { t } from "./i18n.ts";
export let error: unknown;
</script>

<div class="container">
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<circle cx="12" cy="12" r="10" />
		<line x1="12" y1="8" x2="12" y2="12" />
		<line x1="12" y1="16" x2="12.01" y2="16" />
	</svg>

	<div class="text">
		{#if error instanceof BibTeXSyntaxError}
			<strong>{$t('feedback.bibtexProblem')}</strong><br />
			{error.name} {$t('feedback.onLine')} {error.line} {$t('feedback.column')} {error.column}<br />
			{#if error.hint}
				{error.hint}
			{:else}
				{$t('feedback.unexpected')} {JSON.stringify(error.char)} {$t('feedback.in')} {error.node.type}.
			{/if}
		{:else}
			<strong>{$t('feedback.bibtexProblem')}</strong><br />
			{$t('feedback.unknownError')} {error}<br />
			{$t('feedback.probablyBug')}
		{/if}
	</div>
</div>

<style>
	.container {
		display: flex;
		gap: 20px;
		margin-left: 8px;
		align-items: center;
	}
	svg {
		flex: 0 0 24px;
	}
	circle,
	line {
		stroke: var(--red);
	}
</style>
