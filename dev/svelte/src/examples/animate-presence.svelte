<script>
    import { AnimatePresence, motion } from "motion-s"

    let visible = $state(true)

    const style = {
        width: 100,
        height: 100,
        background: "#fff",
        borderRadius: 20,
    }
</script>

<div class="wrap">
    <p>Tap to enter / exit</p>
    <button onclick={() => (visible = !visible)}>toggle</button>
    <AnimatePresence>
        {#if visible}
            <motion.div
                initial={{ opacity: 0, scale: 0.6, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.6, y: -24 }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                {style}
            />
        {/if}
    </AnimatePresence>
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
</style>
