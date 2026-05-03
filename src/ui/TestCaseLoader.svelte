<script lang="ts">
import { TEST_CASES } from "./TestCases.ts";
import { t } from "./i18n.ts";

export let onLoad: (bibtex: string) => void;

let selected = "";

function handleChange() {
	if (selected && TEST_CASES[selected]) {
		onLoad(TEST_CASES[selected]);
		selected = "";
	}
}
</script>

<div class="test-case-loader">
	<label for="test-case-select">{$t('testCase.title')}:</label>
	<select id="test-case-select" bind:value={selected} on:change={handleChange}>
		<option value="">--</option>
		<option value="default">{$t('testCase.default')}</option>
		<option value="duplicates">{$t('testCase.duplicates')}</option>
		<option value="messy">{$t('testCase.messy')}</option>
		<option value="emptyFields">{$t('testCase.emptyFields')}</option>
		<option value="specialChars">{$t('testCase.specialChars')}</option>
	</select>
</div>

<style>
	.test-case-loader {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 12px;
		border-bottom: 1px solid var(--border-color);
		background: var(--dark2);
	}
	.test-case-loader label {
		font: var(--sans-normal);
		color: var(--light3);
		font-size: 13px;
	}
	#test-case-select {
		background: var(--textfield-bg);
		color: var(--header-fg);
		border: 1px solid var(--border-color);
		padding: 3px 8px;
		font: var(--sans-normal);
		font-size: 13px;
		border-radius: 3px;
		cursor: pointer;
	}
	#test-case-select:hover {
		border-color: var(--light-blue);
	}
</style>
