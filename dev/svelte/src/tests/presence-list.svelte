<script>
    import { AnimatePresence, motion } from "motion-s"

    let items = $state(["a", "b", "c"])
</script>

<div class="row">
    <AnimatePresence>
        {#each items as item (item)}
            <motion.div
                id={"item-" + item}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "linear" }}
                onTap={() => (items = items.filter((i) => i !== item))}
                style={{
                    width: 60,
                    height: 60,
                    background: "#fff",
                    borderRadius: 12,
                }}
            />
        {/each}
    </AnimatePresence>
</div>

<style>
    .row {
        display: flex;
        gap: 12px;
        padding: 40px;
    }
</style>
