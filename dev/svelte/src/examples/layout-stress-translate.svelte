<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    import Group from "./_port/layout-stress-translate/Group.svelte"

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
</script>

<MotionConfig transition={{ duration: 2 }}>
    <div data-layout style={css({
    display: "flex",
    flexWrap: "wrap",
    width: "1000px",
    height: "4000px",
    overflow: "hidden",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    "--width": "200px",
    "--height": "200px",
    "--offset": expanded ? "100px" : "0px",
} )} onclick={() => {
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
