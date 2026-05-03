<script lang="ts">
import type { MergeStrategy, OptionsNormalized } from "../optionUtils.ts";
import Checkbox from "./Checkbox.svelte";
import Collapsible from "./Collapsible.svelte";
import Label from "./Label.svelte";
import Option from "./Option.svelte";
import Radio from "./Radio.svelte";
import { t } from "./i18n.ts";

export let options: OptionsNormalized;

let duplicateCheckChecked = options.duplicates !== undefined;
let duplicateCheckKey = options.duplicates?.includes("key") ?? true;
let duplicateCheckDOI = options.duplicates?.includes("doi") ?? false;
let duplicateCheckCitation = options.duplicates?.includes("citation") ?? false;
let duplicateCheckAbstract = options.duplicates?.includes("abstract") ?? false;

let mergeChecked = options.merge !== undefined;
let mergeValue: MergeStrategy = options.merge ?? "combine";

$: {
	if (duplicateCheckChecked) {
		options.duplicates = [];
		if (duplicateCheckKey) options.duplicates.push("key");
		if (duplicateCheckDOI) options.duplicates.push("doi");
		if (duplicateCheckCitation) options.duplicates.push("citation");
		if (duplicateCheckAbstract) options.duplicates.push("abstract");
	} else {
		options.duplicates = undefined;
	}
	options.merge = mergeChecked ? mergeValue : undefined;
}
</script>

<Collapsible title={$t('duplicates.title')} open={true}>
	<Option option="duplicates" bind:checked={duplicateCheckChecked}>
		<p>{$t('duplicates.whatToCheck')}</p>
		<Label>
			<Checkbox name="uniqKEY" bind:checked={duplicateCheckKey} />
			{$t('duplicates.matchingKeys')}
		</Label>
		<Label>
			<Checkbox name="uniqDOI" bind:checked={duplicateCheckDOI} />
			{$t('duplicates.matchingDois')}
		</Label>
		<Label>
			<Checkbox name="uniqCIT" bind:checked={duplicateCheckCitation} />
			{$t('duplicates.similarAuthorTitle')}
		</Label>
		<Label>
			<Checkbox name="uniqABS" bind:checked={duplicateCheckAbstract} />
			{$t('duplicates.similarAbstracts')}
		</Label>
	</Option>

	<Option option="merge" bind:checked={mergeChecked}>
		<Label>
			<Radio name="mergeStrategy" value="combine" bind:group={mergeValue} />
			<span>
				<strong>{$t('duplicates.combine')}</strong><br />
				<small>
					{$t('duplicates.combineDesc')}
				</small>
			</span>
		</Label>
		<Label>
			<Radio name="mergeStrategy" value="overwrite" bind:group={mergeValue} />
			<span>
				<strong>{$t('duplicates.overwrite')}</strong><br />
				<small>
					{$t('duplicates.overwriteDesc')}
				</small>
			</span>
		</Label>
		<Label>
			<Radio name="mergeStrategy" value="first" bind:group={mergeValue} />
			<span>
				<strong>{$t('duplicates.first')}</strong><br />
				<small>{$t('duplicates.firstDesc')}</small>
			</span>
		</Label>
		<Label>
			<Radio name="mergeStrategy" value="last" bind:group={mergeValue} />
			<span>
				<strong>{$t('duplicates.last')}</strong><br />
				<small>{$t('duplicates.lastDesc')}</small>
			</span>
		</Label>
	</Option>
</Collapsible>
