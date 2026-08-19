<script>
    import { AnimatePresence, motion } from "motion-s"

    const colors = ["#ff4d6d", "#7c9cff", "#3ee0a0", "#ffd166"]

    let selected = $state("")
    let open = $state(false)

    const openSwatch = (color) => {
        selected = color
        open = true
    }
</script>

<div class="wrap">
    <p>Tap a square — it morphs with layoutId</p>
    <div class="row">
        {#each colors as color (color)}
            <motion.div
                layoutId={color}
                onTap={() => openSwatch(color)}
                style={{
                    width: 72,
                    height: 72,
                    background: color,
                    borderRadius: 16,
                    cursor: "pointer",
                }}
            />
        {/each}
    </div>
</div>

<AnimatePresence>
    {#if open}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTap={() => (open = false)}
            style={{
                position: "fixed",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0, 0, 0, 0.3)",
                cursor: "pointer",
            }}
        >
            <motion.div
                layoutId={selected}
                style={{
                    width: 240,
                    height: 240,
                    background: selected,
                    borderRadius: 28,
                }}
            />
        </motion.div>
    {/if}
</AnimatePresence>

<style>
    .wrap {
        padding: 40px;
        min-height: 320px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
    .row {
        display: flex;
        gap: 12px;
    }
</style>
