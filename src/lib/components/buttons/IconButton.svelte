<script lang="ts">
	import type { Snippet } from 'svelte';
	import { twMerge, type ClassNameValue } from 'tailwind-merge';

	interface Props {
		class?: ClassNameValue;
		children: Snippet;
		title: string;
		onclick: () => void;
	}

	let { class: className, children, title = '', onclick = () => {} }: Props = $props();
</script>

<button
	{title}
	class={twMerge(
		'inline-flex items-center border-2 border-black bg-white p-1 hover:bg-neutral-200',
		className
	)}
	{onclick}
>
	{@render children()}
</button>
