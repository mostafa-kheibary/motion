<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css } from "$lib/react-port"

    import { containerStyles } from "./_port/layout-stress/shared"

    import Group from "./_port/layout-stress/Group.svelte"

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
</script>

<MotionConfig transition={{ duration: 10, ease: "linear" }}>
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
</MotionConfig>
