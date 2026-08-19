<script lang="ts">
    import { AnimatePresence, motion } from "motion-s"

    import { css } from "$lib/react-port"

    /**
     * An example of a single-child AnimatePresence animation
     */
    const style = {
        width: 100,
        height: 100,
        background: "red",
        opacity: 1,
    };
    let isVisible = $state(true)
    function setVisible(v) {
        isVisible = typeof v === "function" ? v(isVisible) : v
    }
</script>

<div onclick={() => setVisible(!isVisible)} style={css({ width: 1000, height: 1000, background: "green" })}>
    <AnimatePresence initial={false} onExitComplete={() => console.log("rest")}>
        {#if isVisible}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} {style}>
                <AnimatePresence propagate initial={false}>
                    <motion.div exit={{ x: 100 }} transition={{ duration: 1 }} style={{
    width: 50,
    height: 50,
    background: "blue",
}}>Hello</motion.div>
                </AnimatePresence>
            </motion.div>
        {/if}
    </AnimatePresence>
</div>
