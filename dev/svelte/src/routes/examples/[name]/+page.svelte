<script>
  import { page } from "$app/state"
  import { getExampleLoader } from "$lib/catalog"

  const name = $derived(page.params.name ?? "")
  const loader = $derived(getExampleLoader(name))
  let Module = $state()
  let loadError = $state("")

  $effect(() => {
    const current = name
    const load = loader
    Module = undefined
    loadError = ""
    if (!load) {
      // #region agent log
      fetch('http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'402c65'},body:JSON.stringify({sessionId:'402c65',runId:'post-fix',hypothesisId:'D',location:'examples/[name]/+page.svelte',message:'example missing',data:{name},timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      return
    }
    load()
      .then((mod) => {
        if (current !== name) return
        Module = mod.default
        // #region agent log
        fetch('http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'402c65'},body:JSON.stringify({sessionId:'402c65',runId:'post-fix',hypothesisId:'D',location:'examples/[name]/+page.svelte',message:'example loaded',data:{name},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
      })
      .catch((error) => {
        if (current !== name) return
        loadError = String(error)
        // #region agent log
        fetch('http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'402c65'},body:JSON.stringify({sessionId:'402c65',runId:'post-fix',hypothesisId:'A',location:'examples/[name]/+page.svelte',message:'example load error',data:{name,error:String(error)},timestamp:Date.now()})}).catch(()=>{});
        // #endregion
      })
  })
</script>

{#if loadError}
  <div data-example-status="error">
    <p>Failed to load example: {name}</p>
    <pre>{loadError}</pre>
  </div>
{:else if Module}
  <div data-example-status="ready" style="display: contents">
    <Module />
  </div>
{:else if loader}
  <p data-example-status="loading">Loading {name}…</p>
{:else}
  <p data-example-status="missing">Unknown example: {name}</p>
{/if}
