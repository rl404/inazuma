<script lang="ts">
	import type { ClassValue } from 'svelte/elements';
	import { onMount, type Snippet } from 'svelte';

	interface Props {
		class?: ClassValue;
		children: Snippet;
	}

	let { class: className, children }: Props = $props();

	let done = $state(false);
	let isVisible = $state(false);
	let element: HTMLElement;

	onMount(() => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				isVisible = entry.isIntersecting;
				done = done || isVisible;
			});
		});

		observer.observe(element);

		return () => {
			observer.unobserve(element);
		};
	});
</script>

<div class={className} bind:this={element}>
	{#if isVisible || done}
		{@render children()}
	{/if}
</div>
