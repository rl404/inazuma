<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page as appPage } from '$app/state';
	import IconButton from '$lib/components/buttons/IconButton.svelte';
	import Head from '$lib/components/commons/Head.svelte';
	import InfiniteScroll from '$lib/components/commons/InfiniteScroll.svelte';
	import Loading from '$lib/components/commons/Loading.svelte';
	import SearchIcon from '$lib/components/icons/SearchIcon.svelte';
	import TextInput from '$lib/components/inputs/TextInput.svelte';
	import PortraitPage from '$lib/components/pages/PortraitPage.svelte';
	import { getAxiosError, groupArr } from '$lib/utils';
	import axios from 'axios';
	import type { MagazineResponseData } from '../api/magazines/[id]/+server';

	let data: MagazineResponseData[] = [];
	let newData: MagazineResponseData[] = [];
	let newPageData: MagazineResponseData[][] = [];
	let name: string = '';
	let page: number = 1;
	let limit: number = 55;
	let total: number = 0;
	let hasMore: boolean = false;
	let loading: boolean = true;
	let error: string = '';

	$: data = [...data, ...newData];
	$: newPageData = groupArr(data, limit);

	afterNavigate(() => {
		data = [];
		newData = [];
		newPageData = [];

		const params = appPage.url.searchParams;
		name = params.get('name') || '';
		fetchData();
	});

	const fetchData = () => {
		loading = true;
		error = '';

		const queries = new URLSearchParams({
			name: name.trim(),
			page: page.toString(),
			limit: limit.toString()
		});

		axios
			.get(`/api/magazines?${queries.toString()}`)
			.then((resp) => {
				newData = resp.data.data;
				total = resp.data.meta.total;
				hasMore = newData.length >= limit;
			})
			.catch((err) => (error = getAxiosError(err)))
			.finally(() => (loading = false));
	};

	const loadMore = () => {
		page++;
		fetchData();
	};

	const onSearch = () => {
		page = 1;
		const queries = new URLSearchParams({ name: name });
		goto(resolve(`/magazines?${queries.toString()}`));
	};
</script>

<Head title="Magazine List" description="Search manga magazine in manga style." />

<svelte:head>
	<link rel="canonical" href="https://inazuma.rl404.com/magazines" />
</svelte:head>

<PortraitPage>
	<div class="grid grid-cols-5 gap-1">
		<div class="col-span-5 text-xs lg:text-base">
			0. Magazine List ({total.toLocaleString()})
		</div>
		<div class="col-span-5 flex gap-1">
			<TextInput
				placeholder="magazine name..."
				class="grow lg:text-xl"
				inputClass="bg-linear-to-r from-white to-green-200"
				bind:value={name}
				onEnter={onSearch}
				onReset={onSearch}
			/>
			<IconButton title="search" on:click={onSearch}>
				<SearchIcon class="size-4 lg:size-5" />
			</IconButton>
		</div>
		{#each data.slice(0, limit) as magazine, i (i)}
			<a
				href={resolve(`/manga?magazine_id=${magazine.id}`)}
				title={magazine.name}
				class="flex aspect-video items-center justify-center border-2 border-black bg-linear-to-r from-white to-green-50 p-1 text-center lg:p-2"
			>
				<span class="line-clamp-1 text-xs sm:line-clamp-2 lg:text-base">
					{magazine.name}
				</span>
			</a>
		{/each}
		{#if !loading && data.length === 0 && error === ''}
			<div class="col-span-5 text-center">no results</div>
		{/if}
	</div>
</PortraitPage>

{#each newPageData.slice(1) as newPage, i (i)}
	<PortraitPage>
		<div class="grid grid-cols-5 gap-1">
			<div class="col-span-5 text-xs lg:text-base">
				0. Magazine List ({total.toLocaleString()})
			</div>
			{#each newPage as magazine (magazine.id)}
				<a
					href={resolve(`/manga?magazine_id=${magazine.id}`)}
					title={magazine.name}
					class="flex aspect-video items-center justify-center border-2 border-black bg-linear-to-r from-white to-green-50 p-1 text-center lg:p-2"
				>
					<span class="line-clamp-1 text-xs sm:line-clamp-2 lg:text-base">
						{magazine.name}
					</span>
				</a>
			{/each}
		</div>
	</PortraitPage>
{/each}

{#if error !== ''}
	<div class="text-center text-red-500">{error}</div>
{/if}

{#if loading}
	<Loading class="size-5" />
{/if}

{#if hasMore}
	<InfiniteScroll {hasMore} onLoadMore={loadMore} />
{/if}
