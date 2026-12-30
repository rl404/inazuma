<script lang="ts">
	import { fromAction } from 'svelte/attachments';
	import IconButton from '#lib/components/buttons/IconButton.svelte';
	import Border from '#lib/components/commons/Border.svelte';
	import FilterIcon from '#lib/components/icons/FilterIcon.svelte';
	import { clickAway } from '#lib/utils/index.ts';
	import type { GenreResponseData } from '../api/genres/[id]/+server';
	import type { MagazineResponseData } from '../api/magazines/[id]/+server';
	import FilterAuthor from './FilterAuthor.svelte';
	import FilterDate from './FilterDate.svelte';
	import FilterGenre from './FilterGenre.svelte';
	import FilterMagazine from './FilterMagazine.svelte';
	import FilterNsfw from './FilterNsfw.svelte';
	import FilterStatus from './FilterStatus.svelte';
	import FilterType from './FilterType.svelte';

	interface Props {
		magazines: MagazineResponseData[];
		genres: GenreResponseData[];
		type: string;
		status: string;
		startDate: Date | null;
		endDate: Date | null;
		authorID: string;
		magazineID: string;
		genreID: string;
		nsfw: string;
		onSubmit: () => void;
	}

	let {
		magazines,
		genres,
		type = $bindable(),
		status = $bindable(),
		startDate = $bindable(),
		endDate = $bindable(),
		authorID = $bindable(),
		magazineID = $bindable(),
		genreID = $bindable(),
		nsfw = $bindable(),
		onSubmit
	}: Props = $props();

	let authorName = $state('');
	let show = $state(false);

	const onToggle = () => {
		show = !show;
	};

	const onHide = () => {
		show = false;
	};

	const onClick = () => {
		onHide();
		onSubmit();
	};

	const onReset = () => {
		type = '';
		status = '';
		startDate = null;
		endDate = null;
		authorID = '';
		authorName = '';
		magazineID = '';
		genreID = '';
	};
</script>

<div class="relative" {@attach fromAction(clickAway(onHide))}>
	<IconButton title="filter" onclick={onToggle}>
		<FilterIcon class="size-4 lg:size-5" />
	</IconButton>
	{#if show}
		<div
			class="absolute top-full right-0 z-10 mt-1 grid w-sm grid-cols-6 gap-2 border-2 border-black bg-linear-to-t from-red-200 to-white p-2 text-xs lg:w-md lg:text-base"
		>
			<div class="col-span-2">
				<FilterType bind:value={type} />
			</div>
			<div class="col-span-2">
				<FilterStatus bind:value={status} />
			</div>
			<div class="col-span-2">
				<FilterNsfw bind:value={nsfw} />
			</div>
			<div class="col-span-3">
				<FilterDate label="Start Date" bind:value={startDate} />
			</div>
			<div class="col-span-3">
				<FilterDate label="End Date" bind:value={endDate} />
			</div>
			<div class="col-span-2">
				<FilterAuthor bind:valueID={authorID} bind:valueName={authorName} />
			</div>
			<div class="col-span-2">
				<FilterMagazine bind:value={magazineID} {magazines} />
			</div>
			<div class="col-span-2">
				<FilterGenre bind:value={genreID} {genres} />
			</div>
			<Border class="col-span-6" />
			<button
				class="col-span-3 border border-black bg-white hover:bg-neutral-200"
				onclick={onReset}
			>
				Reset
			</button>
			<button
				class="col-span-3 border border-black bg-white hover:bg-neutral-200"
				onclick={onClick}
			>
				Submit
			</button>
		</div>
	{/if}
</div>
