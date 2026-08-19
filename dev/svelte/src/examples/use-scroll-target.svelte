<script>
    import { motion, useScroll, useTransform } from "motion-s"

    const container = { current: null }
    const target = { current: null }

    const { scrollYProgress } = useScroll({
        container,
        target,
        offset: ["start end", "end start"],
    })
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 1, 0.55])
    const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 0, 18])
    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        ["#7c9cff", "#fff", "#ff4d6d"]
    )

    const bindContainer = (node) => {
        container.current = node
        return () => {
            container.current = null
        }
    }
</script>

<div class="wrap">
    <p>Scroll — useScroll target + offset ["start end", "end start"]</p>
    <div class="scroller" {@attach bindContainer}>
        <div class="spacer"></div>
        <motion.div
            ref={target}
            style={{
                scale,
                rotate,
                backgroundColor,
                width: 160,
                height: 160,
                borderRadius: 24,
                margin: "0 auto",
            }}
        />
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
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
    }
    .spacer {
        height: 420px;
    }
</style>
