<script lang="ts">
	import type { Snippet } from 'svelte';
	import { twMerge, type ClassNameValue } from 'tailwind-merge';

	interface Props {
		class?: ClassNameValue;
		children?: Snippet;
	}

	let { class: className, children }: Props = $props();
</script>

<div class={twMerge('inline-flex w-full items-center justify-center', className)}>
	<hr class="h-px w-full border-0 bg-neutral-200" />
	{@render children?.()}
	<hr class="h-px w-full border-0 bg-neutral-200" />
</div>
