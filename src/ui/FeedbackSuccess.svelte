<script lang="ts">
import type { BibTeXTidyResult } from "../index.ts";
import type { OptionsNormalized } from "../optionUtils.ts";
import { t } from "./i18n.ts";

export let options: OptionsNormalized;
export let result: BibTeXTidyResult;
export let entriesBefore: number | undefined = undefined;

let warnings = result.warnings.filter((w) => w.code !== "DUPLICATE_ENTRY");
let dupes = result.warnings.filter((w) => w.code === "DUPLICATE_ENTRY");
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
		class="feather feather-info"
		><circle cx="12" cy="12" r="10" /><line
			x1="12"
			y1="16"
			x2="12"
			y2="12"
		/><line x1="12" y1="8" x2="12.01" y2="8" /></svg
	>

	<div class="text">
		<strong>{$t('feedback.successful')}</strong><br />
		{$t('feedback.tidiedEntries').replace('{n}', String(result.count))}

		{#if warnings.length > 0}
			<ul class="warning-list">
				{#each warnings as warning}
					<li>{warning.message}</li>
				{/each}
			</ul>
		{/if}

		{#if dupes.length === 0}
			{$t('feedback.noDuplicates')}
		{:else}
			<strong>
				{dupes.length}
				{dupes.length === 1 ? $t('feedback.duplicate') : $t('feedback.duplicates')}
				{options.merge ? $t('feedback.merged') : $t('feedback.found')}:
			</strong>
			<ul class="warning-list">
				{#each dupes as dupe}
					<li>{dupe.message}</li>
				{/each}
			</ul>
		{/if}

		{#if entriesBefore !== undefined}
			<div class="stats">
				<div class="stat-row">
					<span class="stat-label">{$t('stats.entriesBefore')}</span>
					<span class="stat-value">{entriesBefore}</span>
				</div>
				<div class="stat-row">
					<span class="stat-label">{$t('stats.entriesAfter')}</span>
					<span class="stat-value">{result.count}</span>
				</div>
				{#if dupes.length > 0}
					<div class="stat-row">
						<span class="stat-label">{$t('stats.duplicatesFound')}</span>
						<span class="stat-value">{dupes.length}</span>
					</div>
				{/if}
				{#if warnings.length > 0}
					<div class="stat-row">
						<span class="stat-label">{$t('stats.warnings')}</span>
						<span class="stat-value">{warnings.length}</span>
					</div>
				{/if}
			</div>
		{/if}
	</div>
</div>

<style>
	strong {
		font: var(--sans-h2);
	}
	.container {
		display: flex;
		gap: 20px;
		margin-left: 8px;
		align-items: flex-start;
	}
	.warning-list {
		padding-left: 18px;
	}
	svg {
		flex: 0 0 24px;
		margin-top: 2px;
	}
	circle,
	line {
		stroke: var(--green);
	}
	.stats {
		margin-top: 8px;
		padding: 8px 12px;
		background: var(--dark3);
		border-radius: 4px;
		font-size: 13px;
	}
	.stat-row {
		display: flex;
		justify-content: space-between;
		padding: 2px 0;
	}
	.stat-label {
		color: var(--light3);
	}
	.stat-value {
		color: var(--header-fg);
		font-weight: 500;
	}
</style>
