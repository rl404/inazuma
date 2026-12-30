<script lang="ts">
	import { DateInput } from 'date-picker-svelte';
	import XmarkIcon from '#lib/components/icons/XmarkIcon.svelte';

	interface Props {
		label: string;
		value: Date | null;
	}

	let { label, value = $bindable() }: Props = $props();

	const onclick = () => (value = null);
</script>

<div class="grid">
	<div>{label}</div>
	<div class="relative">
		<DateInput
			bind:value
			placeholder="date"
			format="yyyy-MM-dd"
			closeOnSelection
			class="[&>.picker]:right-0 [&>input]:h-5.5 [&>input]:w-full! [&>input]:rounded-none! [&>input]:border! [&>input]:border-black! [&>input]:bg-white focus:[&>input]:shadow-none!"
		/>
		{#if value != null}
			<button
				title="clear"
				class="absolute inset-y-0 right-1 z-10 text-red-500 hover:opacity-70"
				{onclick}
			>
				<XmarkIcon class="h-3 w-3" />
			</button>
		{/if}
	</div>
</div>
