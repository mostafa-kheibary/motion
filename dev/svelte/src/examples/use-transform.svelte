<script>
    import { motion, useMotionValue, useTransform } from "motion-s"

    const x = useMotionValue(0)
    const rotate = useTransform(x, [-200, 200], [-45, 45])
    const scale = useTransform(x, [-200, 0, 200], [0.75, 1, 0.75])
    const opacity = useTransform(x, [-200, 0, 200], [0.4, 1, 0.4])
    const backgroundColor = useTransform(
        x,
        [-200, 0, 200],
        ["#f09", "#fff", "#0f8"]
    )
</script>

<div class="wrap">
    <p>Drag horizontally — x maps to rotate, scale, opacity, color</p>
    <motion.div
        drag="x"
        dragConstraints={{ left: -200, right: 200 }}
        dragMomentum={false}
        style={{
            x,
            rotate,
            scale,
            opacity,
            backgroundColor,
            width: 100,
            height: 100,
            borderRadius: 20,
            cursor: "grab",
        }}
    />
</div>

<style>
    .wrap {
        padding: 40px;
        min-height: 280px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
