<script lang="ts">
import { DEFAULT_WRAP } from "../optionDefinitions.ts";
import type { OptionsNormalized } from "../optionUtils.ts";
import Collapsible from "./Collapsible.svelte";
import Option from "./Option.svelte";
import { t } from "./i18n.ts";

export let options: OptionsNormalized;

let alignChecked = options.align > 1;
let alignValue = alignChecked ? options.align : 13;
let wrapChecked = options.wrap !== undefined;
let wrapValue = options.wrap ?? DEFAULT_WRAP;

$: {
	options.align = alignChecked ? alignValue : 1;
	options.wrap = wrapChecked ? wrapValue : undefined;
}
</script>

<Collapsible title={$t('whitespace.title')} open={true}>
	<Option option="align" bind:checked={alignChecked}>
		<label>
			{$t('whitespace.column')}
			<input name="alignnum" type="number" bind:value={alignValue} />
		</label>
	</Option>

	<Option option="wrap" bind:checked={wrapChecked}>
		<label>
			{$t('whitespace.column')}
			<input name="wrapnum" type="number" bind:value={wrapValue} />
		</label>
	</Option>

	<Option option="blankLines" bind:checked={options.blankLines} />
</Collapsible>
