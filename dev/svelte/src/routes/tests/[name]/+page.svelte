<script>
  import { page } from "$app/state"
  import { getTest } from "$lib/catalog"

  const Module = $derived(getTest(page.params.name ?? ""))
</script>

{#if Module}
  <Module />
{:else}
  <p>Unknown test: {page.params.name}</p>
{/if}
