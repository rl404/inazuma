<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page as appPage } from '$app/state';
	import axios from 'axios';
	import IconButton from '#lib/components/buttons/IconButton.svelte';
	import Head from '#lib/components/commons/Head.svelte';
	import InfiniteScroll from '#lib/components/commons/InfiniteScroll.svelte';
	import Loading from '#lib/components/commons/Loading.svelte';
	import SearchIcon from '#lib/components/icons/SearchIcon.svelte';
	import TextInput from '#lib/components/inputs/TextInput.svelte';
	import PortraitPage from '#lib/components/pages/PortraitPage.svelte';
	import { formatAuthor, groupArr, handleAxiosError } from '#lib/utils/index.ts';
	import type { AuthorResponseData } from '../api/authors/[id]/+server';
	import type { AuthorsResponse } from '../api/authors/+server';

	let data = $state<AuthorResponseData[]>([]);
	let pageData = $state<AuthorResponseData[][]>([]);
	let name = $state('');
	let page: number = 1;
	let limit: number = 55;
	let total = $state(0);
	let hasMore = $state(false);
	let loading = $state(true);
	let error = $state('');

	afterNavigate(() => {
		page = 1;
		data = [];
		pageData = [];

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
			.get<AuthorsResponse>(`/api/authors?${queries.toString()}`)
			.then((resp) => {
				total = resp.data.meta.total;
				data.push(...resp.data.data);
				pageData = groupArr(data, limit);
				hasMore = resp.data.data.length >= limit;
			})
			.catch((err) => (error = handleAxiosError(err)))
			.finally(() => (loading = false));
	};

	const loadMore = () => {
		page++;
		fetchData();
	};

	const onSearch = () => {
		const queries = new URLSearchParams({ name: name });
		void goto(resolve(`/authors?${queries.toString()}`));
	};
</script>

<Head title="Author List" description="Search manga author in manga style." />

<svelte:head>
	<link rel="canonical" href="https://inazuma.rl404.com/authors" />
</svelte:head>

<PortraitPage>
	<div class="grid grid-cols-5 gap-1">
		<div class="col-span-5 text-xs lg:text-base">
			0. Author List ({total.toLocaleString()})
		</div>
		<div class="col-span-5 flex gap-1">
			<TextInput
				placeholder="author name..."
				class="grow lg:text-xl"
				inputClass="bg-linear-to-r from-white to-blue-200"
				bind:value={name}
				onEnter={onSearch}
				onReset={onSearch}
			/>
			<IconButton title="search" onclick={onSearch}>
				<SearchIcon class="size-4 lg:size-5" />
			</IconButton>
		</div>
		{#each data.slice(0, limit) as author (author.id)}
			<a
				href={resolve(`/manga?author_id=${author.id}`)}
				title={formatAuthor(author.first_name, author.last_name)}
				class="flex aspect-video items-center justify-center border-2 border-black bg-linear-to-r from-white to-blue-50 p-1 text-center lg:p-2"
			>
				<span class="line-clamp-1 text-xs sm:line-clamp-2 lg:text-base">
					{formatAuthor(author.first_name, author.last_name)}
				</span>
			</a>
		{/each}
		{#if !loading && data.length === 0 && error === ''}
			<div class="col-span-5 text-center">no results</div>
		{/if}
	</div>
</PortraitPage>

{#each pageData.slice(1) as newPage, i (i)}
	<PortraitPage>
		<div class="col-span-5 text-xs lg:text-base">
			0. Author List ({total.toLocaleString()})
		</div>
		<div class="grid grid-cols-5 gap-1">
			{#each newPage as author (author.id)}
				<a
					href={resolve(`/manga?author_id=${author.id}`)}
					title={formatAuthor(author.first_name, author.last_name)}
					class="flex aspect-video items-center justify-center border-2 border-black bg-linear-to-r from-white to-blue-50 p-1 text-center lg:p-2"
				>
					<span class="line-clamp-1 text-xs sm:line-clamp-2 lg:text-base">
						{formatAuthor(author.first_name, author.last_name)}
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
