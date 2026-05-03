<script lang="ts">
import { createEventDispatcher } from "svelte";
import { t } from "./i18n.ts";

export let before: string;
export let after: string;

let dispatch = createEventDispatcher<{ accept: undefined; reject: undefined }>();

type DiffLine = {
	type: "same" | "added" | "removed";
	content: string;
	lineNumBefore?: number;
	lineNumAfter?: number;
};

function computeDiff(beforeStr: string, afterStr: string): DiffLine[] {
	const beforeLines = beforeStr.split("\n");
	const afterLines = afterStr.split("\n");
	const result: DiffLine[] = [];

	let beforeIdx = 0;
	let afterIdx = 0;

	while (beforeIdx < beforeLines.length || afterIdx < afterLines.length) {
		if (beforeIdx < beforeLines.length && afterIdx < afterLines.length) {
			if (beforeLines[beforeIdx] === afterLines[afterIdx]) {
				result.push({
					type: "same",
					content: beforeLines[beforeIdx],
					lineNumBefore: beforeIdx + 1,
					lineNumAfter: afterIdx + 1,
				});
				beforeIdx++;
				afterIdx++;
			} else {
				let matchAhead = false;
				for (let k = 1; k <= 3; k++) {
					if (afterIdx + k < afterLines.length && beforeLines[beforeIdx] === afterLines[afterIdx + k]) {
						for (let m = 0; m < k; m++) {
							result.push({
								type: "added",
								content: afterLines[afterIdx + m],
								lineNumAfter: afterIdx + m + 1,
							});
						}
						afterIdx += k;
						matchAhead = true;
						break;
					}
					if (beforeIdx + k < beforeLines.length && beforeLines[beforeIdx + k] === afterLines[afterIdx]) {
						for (let m = 0; m < k; m++) {
							result.push({
								type: "removed",
								content: beforeLines[beforeIdx + m],
								lineNumBefore: beforeIdx + m + 1,
							});
						}
						beforeIdx += k;
						matchAhead = true;
						break;
					}
				}
				if (!matchAhead) {
					result.push({
						type: "removed",
						content: beforeLines[beforeIdx],
						lineNumBefore: beforeIdx + 1,
					});
					result.push({
						type: "added",
						content: afterLines[afterIdx],
						lineNumAfter: afterIdx + 1,
					});
					beforeIdx++;
					afterIdx++;
				}
			}
		} else if (beforeIdx < beforeLines.length) {
			result.push({
				type: "removed",
				content: beforeLines[beforeIdx],
				lineNumBefore: beforeIdx + 1,
			});
			beforeIdx++;
		} else {
			result.push({
				type: "added",
				content: afterLines[afterIdx],
				lineNumAfter: afterIdx + 1,
			});
			afterIdx++;
		}
	}

	return result;
}

$: diffLines = computeDiff(before, after);
$: addedCount = diffLines.filter((l) => l.type === "added").length;
$: removedCount = diffLines.filter((l) => l.type === "removed").length;
</script>

<div class="diff-container">
	<div class="diff-header">
		<h2>{$t('diff.title')}</h2>
		<div class="diff-stats">
			{#if addedCount > 0}
				<span class="stat-added">+{addedCount} {$t('diff.added')}</span>
			{/if}
			{#if removedCount > 0}
				<span class="stat-removed">-{removedCount} {$t('diff.removed')}</span>
			{/if}
			{#if addedCount === 0 && removedCount === 0}
				<span class="stat-same">✓</span>
			{/if}
		</div>
		<div class="diff-actions">
			<button class="btn-accept" on:click={() => dispatch('accept')}>
				{$t('diff.accept')}
			</button>
			<button class="btn-reject" on:click={() => dispatch('reject')}>
				{$t('diff.reject')}
			</button>
		</div>
	</div>
	<div class="diff-content">
		{#each diffLines as line}
			<div class="diff-line diff-{line.type}">
				<span class="line-num">
					{line.type === 'removed' ? (line.lineNumBefore ?? '') : ''}
					{line.type === 'added' ? (line.lineNumAfter ?? '') : ''}
					{line.type === 'same' ? (line.lineNumAfter ?? '') : ''}
				</span>
				<span class="line-prefix">
					{line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
				</span>
				<span class="line-content">{line.content}</span>
			</div>
		{/each}
	</div>
</div>

<style>
	.diff-container {
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}
	.diff-header {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 12px 16px;
		border-bottom: 1px solid var(--border-color);
		background: var(--dark2);
	}
	.diff-header h2 {
		font: var(--sans-h1);
		color: var(--header-fg);
		margin: 0;
	}
	.diff-stats {
		display: flex;
		gap: 12px;
		font-size: 13px;
	}
	.stat-added {
		color: var(--green);
	}
	.stat-removed {
		color: var(--red);
	}
	.stat-same {
		color: var(--green);
	}
	.diff-actions {
		margin-left: auto;
		display: flex;
		gap: 8px;
	}
	.btn-accept {
		background: var(--green);
		border: 0;
		color: var(--main-bg);
		font: var(--sans-normal);
		font-weight: 500;
		padding: 6px 16px;
		border-radius: 3px;
		cursor: pointer;
	}
	.btn-accept:hover {
		opacity: 0.85;
	}
	.btn-reject {
		background: var(--dark5);
		border: 0;
		color: var(--light2);
		font: var(--sans-normal);
		padding: 6px 16px;
		border-radius: 3px;
		cursor: pointer;
	}
	.btn-reject:hover {
		background: var(--dark7);
	}
	.diff-content {
		flex: 1;
		overflow: auto;
		font: var(--mono-normal);
		font-size: 14px;
		line-height: 1.4em;
		padding: 8px 0;
	}
	.diff-line {
		display: flex;
		padding: 0 12px;
		min-height: 20px;
	}
	.diff-added {
		background: rgba(5, 196, 107, 0.12);
	}
	.diff-removed {
		background: rgba(222, 48, 64, 0.12);
	}
	.line-num {
		flex: 0 0 40px;
		color: var(--light6);
		text-align: right;
		padding-right: 8px;
		user-select: none;
	}
	.line-prefix {
		flex: 0 0 16px;
		user-select: none;
	}
	.diff-added .line-prefix {
		color: var(--green);
	}
	.diff-removed .line-prefix {
		color: var(--red);
	}
	.line-content {
		flex: 1;
		white-space: pre;
	}
</style>
