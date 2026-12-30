<script lang="ts">
	import { fromAction } from 'svelte/attachments';
	import IconButton from '#lib/components/buttons/IconButton.svelte';
	import SortIcon from '#lib/components/icons/SortIcon.svelte';
	import { clickAway } from '#lib/utils/index.ts';

	interface Props {
		value: string;
		onSort: () => void;
	}

	let { value = $bindable(), onSort }: Props = $props();

	const sorts = [
		{ label: 'Title ASC', value: 'title' },
		{ label: 'Title DESC', value: '-title' },
		{ label: 'Score ASC', value: 'mean' },
		{ label: 'Score DESC', value: '-mean' },
		{ label: 'Rank ASC', value: 'rank' },
		{ label: 'Rank DESC', value: '-rank' },
		{ label: 'Popularity ASC', value: 'popularity' },
		{ label: 'Popularity DESC', value: '-popularity' },
		{ label: 'Member ASC', value: 'member' },
		{ label: 'Member DESC', value: '-member' },
		{ label: 'Favorite ASC', value: 'favorite' },
		{ label: 'Favorite DESC', value: '-favorite' },
		{ label: 'Start Date ASC', value: 'start_date' },
		{ label: 'Start Date DESC', value: '-start_date' }
	];

	let show = $state(false);

	const onToggle = () => {
		show = !show;
	};

	const onHide = () => {
		show = false;
	};

	const onchange = () => {
		onHide();
		onSort();
	};
</script>

<div class="relative" {@attach fromAction(clickAway(onHide))}>
	<IconButton title="sort" onclick={onToggle}>
		<SortIcon class="size-4 lg:size-5" />
	</IconButton>
	{#if show}
		<div
			class="absolute top-full right-0 z-10 mt-1 grid w-36 gap-1 border-2 border-black bg-linear-to-t from-red-200 to-white p-1 text-xs lg:w-48 lg:text-base"
		>
			{#each sorts as sort (sort.value)}
				<label>
					<input type="radio" bind:group={value} value={sort.value} {onchange} />
					{sort.label}
				</label>
			{/each}
		</div>
	{/if}
</div>
