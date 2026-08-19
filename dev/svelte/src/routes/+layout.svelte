<script>
  import "../index.css"
  import { exampleNames } from "$lib/catalog"
  import { page } from "$app/state"
  let { children } = $props()

  $effect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'402c65'},body:JSON.stringify({sessionId:'402c65',runId:'post-fix',hypothesisId:'D',location:'+layout.svelte:mount',message:'playground layout',data:{exampleCount:exampleNames.length,path:page.url.pathname},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  })
</script>

<svelte:window
  onerror={(event) => {
    // #region agent log
    fetch('http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'402c65'},body:JSON.stringify({sessionId:'402c65',runId:'post-fix',hypothesisId:'A',location:'+layout.svelte:error',message:'window.error',data:{message:event.message,filename:event.filename,lineno:event.lineno,path:location.pathname},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  }}
  onunhandledrejection={(event) => {
    // #region agent log
    fetch('http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'402c65'},body:JSON.stringify({sessionId:'402c65',runId:'post-fix',hypothesisId:'E',location:'+layout.svelte:unhandledrejection',message:'unhandledrejection',data:{reason:String(event.reason),path:location.pathname},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  }}
/>

{@render children()}
