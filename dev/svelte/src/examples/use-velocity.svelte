<script>
    import {
        motion,
        useMotionValue,
        useMotionValueEvent,
        useTransform,
        useVelocity,
    } from "motion-s"

    const x = useMotionValue(0)
    const velocity = useVelocity(x)
    const scale = useTransform(velocity, [-1800, 0, 1800], [1.35, 1, 1.35])
    let vNow = $state(0)

    useMotionValueEvent(velocity, "change", (v) => {
        vNow = Math.round(v)
    })
</script>

<div class="wrap">
    <p>Drag horizontally — velocity {vNow}</p>
    <motion.div
        drag="x"
        dragConstraints={{ left: -180, right: 180 }}
        dragMomentum={false}
        style={{
            x,
            scale,
            width: 100,
            height: 100,
            backgroundColor: "#fff",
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
