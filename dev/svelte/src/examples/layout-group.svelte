<script>
    import { AnimatePresence, LayoutGroup, motion } from "motion-s"

    let open = $state([false, false, false])
    const items = [0, 1, 2]
    const colors = ["#ff4d6d", "#7c9cff", "#3ee0a0"]
</script>

<div class="wrap">
    <p>Tap a row — LayoutGroup moves siblings as it resizes</p>
    <LayoutGroup>
        <motion.div
            layout
            style={{
                width: 240,
                padding: 16,
                backgroundColor: "#fff",
                borderRadius: 20,
            }}
        >
            {#each items as i (i)}
                <motion.div
                    layout
                    onTap={() => (open[i] = !open[i])}
                    style={{
                        padding: 16,
                        marginBottom: i === items.length - 1 ? 0 : 12,
                        backgroundColor: "rgba(0, 0, 0, 0.08)",
                        borderRadius: 12,
                        overflow: "hidden",
                        cursor: "pointer",
                    }}
                >
                    <motion.div
                        layout
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: 20,
                            backgroundColor: colors[i],
                        }}
                    />
                    <AnimatePresence initial={false}>
                        {#if open[i]}
                            <motion.div
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div class="line"></div>
                                <div class="line"></div>
                                <div class="line"></div>
                            </motion.div>
                        {/if}
                    </AnimatePresence>
                </motion.div>
            {/each}
        </motion.div>
    </LayoutGroup>
</div>

<style>
    .wrap {
        padding: 40px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
    .line {
        width: 160px;
        height: 8px;
        margin-top: 12px;
        background: rgba(0, 0, 0, 0.2);
        border-radius: 99px;
    }
</style>
