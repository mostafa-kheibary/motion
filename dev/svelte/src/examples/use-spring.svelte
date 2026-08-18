<script>
    import { motion, useSpring } from "motion-s"

    const x = useSpring(0, { stiffness: 260, damping: 22 })
    const y = useSpring(0, { stiffness: 260, damping: 22 })

    const move = (event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        x.set(event.clientX - bounds.left - 40)
        y.set(event.clientY - bounds.top - 40)
    }
</script>

<div class="wrap">
    <p>Move in the pad — useSpring follows the pointer</p>
    <div class="pad" role="application" onpointermove={move}>
        <motion.div
            style={{
                x,
                y,
                width: 80,
                height: 80,
                backgroundColor: "#fff",
                borderRadius: 24,
            }}
        />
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
    .pad {
        position: relative;
        height: 360px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        overflow: hidden;
        cursor: none;
    }
</style>
