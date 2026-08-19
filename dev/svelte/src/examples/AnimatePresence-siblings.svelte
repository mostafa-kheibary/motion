<script lang="ts">
    import { motion, AnimatePresence, LayoutGroup } from "motion-s"

    import { style } from "./_port/AnimatePresence-siblings/shared"

    import ExitComponent from "./_port/AnimatePresence-siblings/ExitComponent.svelte"

    let isVisible = $state(true)
    function setVisible(v) {
        isVisible = typeof v === "function" ? v(isVisible) : v
    }
</script>

<LayoutGroup>
    <AnimatePresence initial={false} onExitComplete={() => console.log("rest a")}>
        {#if isVisible}
            <ExitComponent id="a" />
        {/if}
    </AnimatePresence>
    <AnimatePresence initial={false} onExitComplete={() => console.log("rest b")}>
        {#if isVisible}
            <ExitComponent id="b" />
        {/if}
    </AnimatePresence>
    <motion.div layout {style} id="c" onclick={() => setVisible(!isVisible)} />
</LayoutGroup>
