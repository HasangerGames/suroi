<script lang="ts">
	import "./layout.css";

	let { children } = $props();
</script>

<svelte:head>
  <title>Suroi - 2D battle royale game</title>
</svelte:head>

{@render children()}
