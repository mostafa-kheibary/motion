<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css } from "$lib/react-port"

    import { containerStyles } from "./_port/layout-memory/shared"

    import Group from "./_port/layout-memory/Group.svelte"

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
    let count = $state(0)
    function setCount(v) {
        count = typeof v === "function" ? v(count) : v
    }
</script>

<MotionConfig transition={{ duration: 10, ease: "linear" }}>
    <button onclick={() => setCount(count + 1)}>Replace children</button>
    {#key count}
    <div data-layout style={css({
    ...containerStyles,
    ...(expanded
        ? {
            "--width": "500px",
            "--height": "500px",
            "--offset": "100px",
        }
        : {
            "--width": "200px",
            "--height": "200px",
            "--offset": "10px",
        }),
})} onclick={() => {
    setExpanded(!expanded);
}}>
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
    {/key}
</MotionConfig>
