<script lang="ts">
import { DEFAULT_FIELD_SORT, DEFAULT_SORT } from "../optionDefinitions.ts";
import type { OptionsNormalized } from "../optionUtils.ts";
import Collapsible from "./Collapsible.svelte";
import Option from "./Option.svelte";
import { t } from "./i18n.ts";

export let options: OptionsNormalized;

let sortFieldsChecked =
	options.sortFields !== undefined && options.sortFields.length > 0;
let sortFieldsValue = (options.sortFields ?? DEFAULT_FIELD_SORT).join(" ");

let sortChecked = options.sort !== undefined && options.sort.length > 0;
let sortValue = (options.sort ?? DEFAULT_SORT).join(" ");

$: {
	options.sortFields =
		sortFieldsChecked && sortFieldsValue.length > 0
			? sortFieldsValue.split(/[\n\t ,]+/)
			: undefined;
	options.sort =
		sortChecked && sortValue.length > 0
			? sortValue.split(/[\n\t ,]+/)
			: undefined;
}
</script>

<Collapsible title={$t('sorting.title')} open={true}>
	<Option option="sort" bind:checked={sortChecked}>
		<label>
			{$t('sorting.sortBy')}
			<textarea name="sortList" spellcheck="false" bind:value={sortValue}></textarea>
		</label>
		<p>
			{@html $t('sorting.sortByHint')}
		</p>
		<p>
			{@html $t('sorting.sortByExtra')}
		</p>
	</Option>

	<Option option="sortFields" bind:checked={sortFieldsChecked}>
		<label>
			{$t('sorting.fieldOrder')}
			<textarea
				name="sortFieldList"
				spellcheck="false"
				bind:value={sortFieldsValue}
			></textarea>
		</label>
		<p>{@html $t('sorting.fieldOrderHint')}</p>
	</Option>
</Collapsible>
