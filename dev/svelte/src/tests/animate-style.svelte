<script>
  import { animateMini } from "motion-s"

  let el

  $effect(() => {
    if (!el) return

    const animation = animateMini(el, { width: 200 }, { duration: 0.1 })

    return () => animation.cancel()
  })

  const style = {
    width: 100,
    height: 100,
    backgroundColor: "#fff",
  }
</script>

<div id="box" bind:this={el} style={style}>test</div>
