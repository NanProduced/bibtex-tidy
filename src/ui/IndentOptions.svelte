<script lang="ts">
import type { OptionsNormalized } from "../optionUtils.ts";
import Collapsible from "./Collapsible.svelte";
import Label from "./Label.svelte";
import Radio from "./Radio.svelte";
import SubOptions from "./SubOptions.svelte";
import { t } from "./i18n.ts";

export let options: OptionsNormalized;

let indent: "tabs" | "spaces" = options.tab ? "tabs" : "spaces";

let spaceValue = options.space;

$: {
	options.space = spaceValue;
	options.tab = indent === "tabs";
}
</script>

<Collapsible title={$t('indent.title')} open={true}>
	<Label title={$t('indent.tabs')}>
		<Radio name="indent" value="tabs" bind:group={indent} />
		{$t('indent.tabs')}
	</Label>
	<Label title={$t('indent.spaces')}>
		<Radio name="indent" value="spaces" bind:group={indent} />
		{$t('indent.spaces')}
	</Label>

	{#if indent === 'spaces'}
		<SubOptions>
			<label>
				{$t('indent.spacesLabel')} <input name="spaces" type="number" bind:value={spaceValue} />
			</label>
		</SubOptions>
	{/if}
</Collapsible>
