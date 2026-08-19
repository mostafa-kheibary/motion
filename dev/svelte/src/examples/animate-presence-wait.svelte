<script>
    import { AnimatePresence, motion } from "motion-s"

    let i = $state(0)
</script>

<div class="wrap">
    <p>Tap — wait for exit before enter</p>
    <button onclick={() => (i += 1)}>next</button>
    <AnimatePresence mode="wait">
        {#key i}
            <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                style={{
                    width: 100,
                    height: 100,
                    borderRadius: 20,
                    background: `hsl(${i * 40} 90% 60%)`,
                }}
            />
        {/key}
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
