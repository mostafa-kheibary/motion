<script lang="ts">
    import { css, wrap } from "$lib/react-port"

    import { num } from "./_port/Benchmark-cold-start-gsap/shared"

    import gsap from "gsap"

    import Box from "./_port/Benchmark-cold-start-gsap/Box.svelte"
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
