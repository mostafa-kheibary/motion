<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    import Group from "./_port/layout-stress-transform-only/Group.svelte"

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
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
})} onclick={() => {
    setExpanded(!expanded);
}}>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
        <Group {expanded}><Group /></Group>
    </div>
</MotionConfig>
