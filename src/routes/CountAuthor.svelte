<script lang="ts">
	import { resolve } from '$app/paths';
	import axios from 'axios';
	import { onMount } from 'svelte';
	import Loading from '#lib/components/commons/Loading.svelte';
	import { handleAxiosError } from '#lib/utils/index.ts';
	import type { AuthorsResponse } from './api/authors/+server';

	let data = $state(0);
	let loading = $state(true);
	let error = $state('');

	onMount(() => {
		axios
			.get<AuthorsResponse>(`/api/authors?limit=0`)
			.then((resp) => (data = resp.data.meta.total))
			.catch((err) => (error = handleAxiosError(err)))
			.finally(() => (loading = false));
	});
</script>

<a href={resolve('/authors')} class="block h-full w-full bg-linear-to-t from-blue-200 to-white">
	{#if loading}
		<div class="flex h-full w-full items-center justify-center">
			<Loading class="size-4" />
		</div>
	{:else if error !== ''}
		<div class="flex h-full w-full items-center justify-center text-xs text-red-500">
			{error}
		</div>
	{:else}
		<div class="flex h-full w-full items-center justify-center text-center">
			<div class="grid">
				<div class="subtitle text-xs lg:text-base">Author</div>
				<div class="text-lg font-bold lg:text-2xl">{data.toLocaleString()}</div>
			</div>
		</div>
	{/if}
</a>
