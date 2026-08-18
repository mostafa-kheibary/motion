<script>
    import AnimatePresence from "../AnimatePresence.svelte"
    import { motion } from "../../../render/components/motion/proxy"

    let { show, opacity } = $props()
</script>

<AnimatePresence>
    {#if show}
        <motion.div
            data-testid="box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: false }}
            style={{ opacity, width: 100, height: 100 }}
        />
    {/if}
</AnimatePresence>
