<script lang="ts">
	import { PUBLIC_GA_ID } from '$app/env/public';
</script>

<svelte:head>
	<script async src="https://www.googletagmanager.com/gtm.js?id={PUBLIC_GA_ID}"></script>
	<script>
		window.dataLayer = window.dataLayer || [];
		function gtag() {
			dataLayer.push(arguments);
		}
		gtag('js', new Date());
	</script>
</svelte:head>
