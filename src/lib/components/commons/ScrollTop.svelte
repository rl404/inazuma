<script lang="ts">
	import ChevronUpIcon from '#lib/components/icons/ChevronUpIcon.svelte';

	let hidden = $state(true);

	const onscroll = () => {
		const container = document.documentElement || document.body;

		if (!container) return;

		if (container.scrollTop > 150) {
			hidden = false;
		} else {
			hidden = true;
		}
	};

	const onclick = () => {
		const container = document.documentElement || document.body;

		container.scroll({
			top: 0,
			behavior: 'smooth'
		});
	};
</script>

<svelte:window {onscroll} />

<div class={['fixed right-0 bottom-0 p-4', { hidden }]} title="scroll to top">
	<button
		type="button"
		class="rounded-full border border-black bg-white p-3 hover:opacity-70"
		{onclick}
	>
		<ChevronUpIcon class="size-4" />
	</button>
</div>
