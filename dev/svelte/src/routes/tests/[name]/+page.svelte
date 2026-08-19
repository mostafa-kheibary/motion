<script>
  import { page } from "$app/state"
  import { getTestLoader } from "$lib/catalog"

  const name = $derived(page.params.name ?? "")
  const loader = $derived(getTestLoader(name))
  let Module = $state()

  $effect(() => {
    const current = name
    const load = loader
    Module = undefined
    if (!load) return
    load().then((mod) => {
      if (current === name) Module = mod.default
    })
  })
</script>

{#if Module}
  <Module />
{:else if loader}
  <p>Loading {name}…</p>
{:else}
  <p>Unknown test: {name}</p>
{/if}
