<script lang="ts">
    import { motion } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    import { num } from "./_port/Benchmark-cold-start-motion/shared"

    import Box from "./_port/Benchmark-cold-start-motion/Box.svelte"
</script>

<div style={css({
    padding: 100,
    width: "100%",
    display: "flex",
    flexWrap: "wrap",
})}>
{#each Array.from({ length: num }) as _, i}
    <Box />
{/each}
</div>
