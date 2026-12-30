<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	type Props = {
		hasMore: boolean;
		onLoadMore: () => void;
	};

	let { hasMore, onLoadMore }: Props = $props();

	let isLoadMore: boolean = false;
	let element: HTMLDocument;

	const onScroll = (e: Event) => {
		if (!hasMore) return;

		const target = e.target as HTMLDocument;
		const offset = calcOffset(target);

		if (offset <= 100) {
			if (!isLoadMore && hasMore) {
				onLoadMore();
			}
			isLoadMore = true;
		} else {
			isLoadMore = false;
		}
	};

	const calcOffset = (target: HTMLDocument) => {
		return (
			target.documentElement.scrollHeight -
			target.documentElement.clientHeight -
			target.documentElement.scrollTop
		);
	};

	onMount(() => {
		if (!document) return;

		element = document;
		element.addEventListener('scroll', onScroll);
		element.addEventListener('resize', onScroll);

		if (hasMore) onLoadMore();
	});

	onDestroy(() => {
		if (!element) return;
		element.removeEventListener('scroll', onScroll);
		element.removeEventListener('resize', onScroll);
	});
</script>
