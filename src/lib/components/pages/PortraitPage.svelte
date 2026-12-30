<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div
	class="relative aspect-portrait w-full overflow-y-scroll bg-white p-4 drop-shadow-lg sm:w-lg lg:w-2xl"
>
	{@render children()}
</div>
