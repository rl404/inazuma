<script lang="ts">
	import { twMerge, type ClassNameValue } from 'tailwind-merge';
	import SpinnerIcon from '#lib/components/icons/SpinnerIcon.svelte';

	interface Props {
		class?: ClassNameValue;
	}

	let { class: className }: Props = $props();
</script>

<SpinnerIcon class={twMerge('animate-spin fill-black text-neutral-200', className)} />
