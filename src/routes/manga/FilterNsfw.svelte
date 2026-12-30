<script lang="ts">
	let { value = $bindable() }: { value: string } = $props();
</script>

<div class="grid">
	<div>NSFW</div>
	<select bind:value class="w-full border border-black bg-white p-1">
		<option value="">All</option>
		<option value="true">True</option>
		<option value="false">False</option>
	</select>
</div>
