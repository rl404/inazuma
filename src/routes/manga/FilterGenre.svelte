<script lang="ts">
	import type { GenreResponseData } from '../api/genres/[id]/+server';

	interface Props {
		value: string;
		genres: GenreResponseData[];
	}

	let { value = $bindable(), genres }: Props = $props();
</script>

<div class="grid">
	<div>Genre</div>
	<select bind:value class="w-full border border-black bg-white p-1">
		<option value="">All</option>
		{#each genres as genre (genre.id)}
			<option value={genre.id.toString()}>{genre.name}</option>
		{/each}
	</select>
</div>
