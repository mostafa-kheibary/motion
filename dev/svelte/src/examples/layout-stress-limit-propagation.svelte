<script lang="ts">
    import { LayoutGroup, motion, MotionConfig } from "motion-s"

    import Group from "./_port/layout-stress-limit-propagation/Group.svelte"

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
    const containerStyles = $derived({
        "--width": "200px",
        "--height": "200px",
        "--offset": expanded ? "100px" : "0px",
        width: expanded ? "500px" : "1000px",
        height: "4000px",
        overflow: "hidden",
        position: "fixed" as const,
        top: 0,
        left: 0,
    })
</script>

<LayoutGroup>
    <MotionConfig transition={{ duration: 2 }}>
        <motion.div data-layout style={containerStyles} onclick={() => {
    setExpanded(!expanded);
}} layout>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
            <Group><Group /></Group>
        </motion.div>
    </MotionConfig>
</LayoutGroup>
