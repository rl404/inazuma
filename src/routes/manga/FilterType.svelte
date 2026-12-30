<script lang="ts">
	import { mangaTypes } from '#lib/utils/const.ts';

	let { value = $bindable() }: { value: string } = $props();

	const types = [
		'MANGA',
		'NOVEL',
		'ONE_SHOT',
		'DOUJINSHI',
		'MANHWA',
		'MANHUA',
		'OEL',
		'LIGHT_NOVEL'
	];
</script>

<div class="grid">
	<div>Type</div>
	<select bind:value class="w-full border border-black bg-white p-1">
		<option value="">All</option>
		{#each types as type (type)}
			<option value={type}>{mangaTypes(type)}</option>
		{/each}
	</select>
</div>
