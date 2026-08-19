<script>
    import { AnimatePresence, Motion, motion } from "motion-s"

    let items = $state([0, 1, 2])
    let n = $state(3)

    const style = {
        width: 72,
        height: 72,
        background: "#fff",
        borderRadius: 16,
        cursor: "pointer",
    }
</script>

<div class="wrap">
    <p>Tap a box to remove — or add one</p>
    <button
        onclick={() => {
            items = [...items, n]
            n += 1
        }}
    >
        add
    </button>
    <div class="row">
        <AnimatePresence>
            {#each items as item (item)}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    onTap={() => (items = items.filter((i) => i !== item))}
                    {style}
                />
            {/each}
        </AnimatePresence>
    </div>
</div>

<style>
    .wrap {
        padding: 40px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
    button {
        margin-bottom: 20px;
    }
    .row {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
    }
</style>
