<script>
    import AnimatePresence from "../AnimatePresence.svelte"
    import { motion } from "../../../render/components/motion/proxy"

    let { show, opacity } = $props()
</script>

<AnimatePresence initial={false}>
    {#if show}
        <motion.div
            data-testid="box"
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 10, ease: "linear" }}
            style={{ opacity, width: 100, height: 100 }}
        />
    {/if}
</AnimatePresence>
