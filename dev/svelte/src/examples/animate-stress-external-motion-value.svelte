<script lang="ts">
    import { motion, useMotionValue } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    import Box from "./_port/animate-stress-external-motion-value/Box.svelte"
</script>

<div style={css({
    padding: 100,
    width: "100%",
    display: "flex",
    flexWrap: "wrap",
})}>
{#each Array.from(Array(1000).keys()) as i, _i (i)}
    <Box {i} />
{/each}
</div>
