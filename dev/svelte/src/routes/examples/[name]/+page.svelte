<script>
  import { page } from "$app/state"
  import { getExample } from "$lib/catalog"

  const Module = $derived(getExample(page.params.name ?? ""))
</script>

{#if Module}
  <Module />
{:else}
  <p>Unknown example: {page.params.name}</p>
{/if}
