<script>
    import { motion, useScroll, useSpring } from "motion-s"

    const container = { current: null }
    const { scrollYProgress } = useScroll({ container })
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    })

    const bindContainer = (node) => {
        container.current = node
        return () => {
            container.current = null
        }
    }
</script>

<div class="wrap">
    <p>Scroll — useScroll + useSpring on a container</p>
    <div class="scroller" {@attach bindContainer}>
        <motion.div
            style={{
                scaleX,
                originX: 0,
                width: "100%",
                height: 6,
                backgroundColor: "#ff4d6d",
                borderRadius: 99,
                position: "sticky",
                top: 0,
                zIndex: 1,
            }}
        />
        {#each [0, 1, 2, 3, 4, 5, 6, 7] as i (i)}
            <div class="block"></div>
        {/each}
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
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
    }
    .block {
        height: 140px;
        margin: 16px;
        border-radius: 16px;
        background: #fff;
    }
</style>
