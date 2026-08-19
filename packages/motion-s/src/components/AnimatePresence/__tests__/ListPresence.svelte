<script>
    import AnimatePresence from "../AnimatePresence.svelte"
    import { motion } from "../../../render/components/motion/proxy"

    let { duration = 10 } = $props()
    let items = $state([0, 1, 2])
</script>

<button
    data-testid="remove-middle"
    onclick={() => (items = items.filter((item) => item !== 1))}
>
    remove
</button>
<AnimatePresence>
    {#each items as item (item)}
        <motion.div
            data-testid={"item-" + item}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration, ease: "linear" }}
            style={{ opacity: 1, width: 100, height: 100 }}
        />
    {/each}
</AnimatePresence>
