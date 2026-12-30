<script lang="ts">
	import { twMerge, type ClassNameValue } from 'tailwind-merge';
	import XmarkIcon from '#lib/components/icons/XmarkIcon.svelte';

	interface Props {
		class?: ClassNameValue;
		value: string;
		placeholder: string;
		inputClass?: ClassNameValue;
		onEnter: () => void;
		onReset: () => void;
	}

	let {
		class: className,
		value = $bindable(''),
		placeholder = '',
		inputClass = '',
		onEnter,
		onReset
	}: Props = $props();

	const onkeypress = (e: KeyboardEvent) => {
		if (e.key !== 'Enter') return;
		onEnter();
	};

	const onclick = () => {
		value = '';
		onReset();
	};
</script>

<div class={twMerge('relative', className)}>
	<input
		{placeholder}
		type="text"
		class={twMerge('w-full border-2 border-black pr-9 pl-1 focus:outline-none', inputClass)}
		bind:value
		{onkeypress}
	/>

	{#if value !== ''}
		<button
			title="clear search"
			class="absolute inset-y-0 right-1 text-red-500 hover:opacity-70"
			{onclick}
		>
			<XmarkIcon class="size-5" />
		</button>
	{/if}
</div>
