<script>
    import { motion } from "motion-s"

    const container = { current: null }
    const items = [0, 1, 2, 3, 4, 5]

    const box = {
        width: 120,
        height: 120,
        borderRadius: 16,
        flexShrink: 0,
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
    <p>Scroll sideways — whileInView uses viewport.root</p>
    <div class="scroller" {@attach bindContainer}>
        <div class="pad"></div>
        {#each items as i (i)}
            <motion.div
                initial={false}
                animate={{ backgroundColor: "#fff" }}
                whileInView={{ backgroundColor: "#3ee0a0" }}
                viewport={{ root: container, amount: 0.7 }}
                transition={{ duration: 0.25 }}
                style={box}
            >
                {i + 1}
            </motion.div>
        {/each}
        <div class="pad"></div>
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
        display: flex;
        gap: 16px;
        align-items: center;
        width: 360px;
        overflow: auto;
        padding: 24px 0;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
    }
    .pad {
        flex: 0 0 280px;
        height: 1px;
    }
</style>
