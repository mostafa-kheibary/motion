<script>
    import { AnimatePresence, motion } from "motion-s"

    const colors = ["#ff4d6d", "#7c9cff"]

    let selected = $state("")
    let open = $state(false)
</script>

<div class="row">
    {#each colors as color, i (color)}
        <motion.div
            id={"swatch-" + i}
            layoutId={color}
            onTap={() => {
                selected = color
                open = true
            }}
            style={{
                width: 60,
                height: 60,
                background: color,
                borderRadius: 12,
            }}
        />
    {/each}
</div>

<AnimatePresence>
    {#if open}
        <motion.div
            id="overlay"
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
                background: "rgba(0, 0, 0, 0.4)",
            }}
        >
            <motion.div
                id="modal"
                layoutId={selected}
                style={{
                    width: 200,
                    height: 200,
                    background: selected,
                    borderRadius: 24,
                }}
            />
        </motion.div>
    {/if}
</AnimatePresence>

<style>
    .row {
        display: flex;
        gap: 12px;
        padding: 40px;
    }
</style>
