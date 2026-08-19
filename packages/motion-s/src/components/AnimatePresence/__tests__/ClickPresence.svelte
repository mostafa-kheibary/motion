<script>
    import AnimatePresence from "../AnimatePresence.svelte"
    import { motion } from "../../../render/components/motion/proxy"

    let { opacity, duration = 10 } = $props()
    let show = $state(true)
</script>

<button data-testid="toggle" onclick={() => (show = !show)}>toggle</button>
<AnimatePresence initial={false}>
    {#if show}
        <motion.div
            data-testid="box"
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration, ease: "linear" }}
            style={{ opacity, width: 100, height: 100 }}
        />
    {/if}
</AnimatePresence>
