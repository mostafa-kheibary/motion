<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    /**
     * An example of three top-level AnimatePresence children controlling the exit of a single
     * component (in this case, the Fragment)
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
    $effect(() => {
        setTimeout(() => {
            setVisible(!isVisible);
        }, 3000);
    })
</script>

<AnimatePresence initial={false} onExitComplete={() => console.log("rest")}>
    {#if isVisible}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} {style} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} style={{ ...style, background: "green" }} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2 }} style={{ ...style, background: "blue" }} />
    {/if}
</AnimatePresence>
