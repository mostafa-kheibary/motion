<script>
    import AnimatePresence from "../AnimatePresence.svelte"
    import { motion } from "../../../render/components/motion/proxy"

    let { opacity, onBoxMount } = $props()
    let visible = $state(true)
</script>

<button data-testid="toggle" onclick={() => (visible = !visible)}>toggle</button>
<AnimatePresence>
    {#if visible}
        <motion.div
            data-testid="box"
            initial={{ opacity: 0, scale: 0.6, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: -24 }}
            transition={{ duration: 0.15, ease: "linear" }}
            style={{ opacity, width: 100, height: 100 }}
            ref={(node) => {
                if (node) onBoxMount?.()
            }}
        />
    {/if}
</AnimatePresence>
