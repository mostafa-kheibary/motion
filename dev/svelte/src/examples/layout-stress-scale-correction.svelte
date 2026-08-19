<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    import Group from "./_port/layout-stress-scale-correction/Group.svelte"

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
    const containerStyle = $derived({
        display: "flex",
        flexWrap: "wrap" as const,
        "--width": expanded ? "500px" : "200px",
        "--height": expanded ? "500px" : "200px",
        "--offset": expanded ? "100px" : "0px",
        width: "1000px",
        height: "4000px",
        overflow: "hidden",
        justifyContent: "flex-start",
        alignItems: "flex-start",
    })
</script>

<MotionConfig transition={{ duration: 2 }}>
    <div data-layout style={css(containerStyle)} onclick={() => {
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
</MotionConfig>
