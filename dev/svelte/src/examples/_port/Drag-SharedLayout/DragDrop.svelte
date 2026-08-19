<script lang="ts">
    import { motion } from "motion-s"

    import type { Box } from "motion-s"

    import { css } from "$lib/react-port"

    import Target from "./Target.svelte"

    const viewportWidth = { current: 0 }
    let is = $state(true)
    function setIs(v) {
        is = typeof v === "function" ? v(is) : v
    }
    let _once0 = false
    $effect(() => {
        if (_once0) return
        _once0 = true
        (() => {
        viewportWidth.current = window.innerWidth;
    })()
    })
</script>

<div style={css({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "50%",
    height: "100%",
})}>
    {#if is}
        <Target onProjectionUpdate={(box: Box) => {
    if (box.x.min > viewportWidth.current / 2 + 100) {
        setIs(false);
    }
}} />
    {/if}
</div>
<div style={css({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "50%",
    height: "100%",
})}>
    {#if !is}
        <Target onProjectionUpdate={(box: Box) => {
    if (box.x.min < viewportWidth.current / 2 - 100) {
        setIs(true);
    }
}} />
    {/if}
</div>
