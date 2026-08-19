<script lang="ts">
    import { motion, AnimatePresence, LayoutGroup } from "motion-s"

    import { style } from "./_port/AnimatePresence-layout-animations-siblings/shared"

    import ExitComponent from "./_port/AnimatePresence-layout-animations-siblings/ExitComponent.svelte"

    let isVisible = $state(true)
    function setVisible(v) {
        isVisible = typeof v === "function" ? v(isVisible) : v
    }
    $effect(() => {
        setTimeout(() => {
            setVisible(!isVisible);
        }, 3000);
    })
</script>

<LayoutGroup>
    <AnimatePresence initial={false} onExitComplete={() => console.log("rest")}>
        {#if isVisible}
            <ExitComponent />
        {/if}
    </AnimatePresence>
    <motion.div layout {style} id="a" />
</LayoutGroup>
