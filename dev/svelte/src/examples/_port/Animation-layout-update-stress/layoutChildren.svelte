<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { maxChildren, maxDepth } from "./shared"

    import LayoutChildren from "./layoutChildren.svelte"

    let { currentDepth } = $props()
</script>


{#each Array.from({ length: maxChildren }) as _, i}
    <motion.div layout style={{
    display: "flex",
    alignItems: "stretch",
    justifyContent: "stretch",
    backgroundColor: currentDepth === 0
        ? "red"
        : currentDepth === 1
            ? "blue"
            : "green",
    width: "25%",
    height: "25%",
}}>
        {#if currentDepth < maxDepth}
            <LayoutChildren currentDepth={currentDepth + 1} />
        {/if}
    </motion.div>
{/each}

