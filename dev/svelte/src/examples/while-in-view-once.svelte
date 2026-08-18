<script>
    import { motion } from "motion-s"

    const container = { current: null }
    const items = [0, 1, 2, 3]

    const box = {
        width: 140,
        height: 90,
        backgroundColor: "#fff",
        borderRadius: 16,
        marginBottom: 24,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#111",
        fontWeight: 600,
    }

    const bindContainer = (node) => {
        container.current = node
        return () => {
            container.current = null
        }
    }
</script>

<div class="wrap">
    <p>Scroll — viewport once plays enter only</p>
    <div class="scroller" {@attach bindContainer}>
        <div class="spacer"></div>
        {#each items as i (i)}
            <motion.div
                initial={{ opacity: 0.2, y: 48, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ amount: 0.6, once: true, root: container }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                style={box}
            >
                {i + 1}
            </motion.div>
        {/each}
        <div class="spacer"></div>
    </div>
</div>

<style>
    .wrap {
        padding: 24px 40px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
    .scroller {
        height: 360px;
        overflow: auto;
        padding: 0 8px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
    }
    .spacer {
        height: 280px;
    }
</style>
