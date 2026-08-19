<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    import Group from "./_port/layout-stress-subtree/Group.svelte"

    let state = $state(false)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
    let _once0 = false
    $effect(() => {
        if (_once0) return
        _once0 = true
        (() => {
        setState(!state);
    })()
    })
</script>

<MotionConfig transition={{ duration: 2 }}>
    <div style={css({
    display: "flex",
    flexWrap: "wrap",
    width: "1000px",
    height: "4000px",
    overflow: "hidden",
    justifyContent: "flex-start",
    alignItems: "flex-start",
})}>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
        <Group><Group /></Group>
    </div>
</MotionConfig>
