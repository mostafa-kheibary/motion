<script>
    import {
        motion,
        useMotionValue,
        useMotionValueEvent,
        useTransform,
    } from "motion-s"

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    let xNow = $state(0)
    let yNow = $state(0)

    useMotionValueEvent(x, "change", (v) => {
        xNow = Math.round(v)
    })
    useMotionValueEvent(y, "change", (v) => {
        yNow = Math.round(v)
    })
    const opacity = useTransform(x, [0, 100], [0, 1])
</script>

<div class="wrap">
    <p>Drag — x {xNow} / y {yNow}</p>
    <motion.div
        drag
        dragMomentum={false}
        style={{
            x,
            y,
            opacity,
            width: 100,
            height: 100,
            background: "#fff",
            borderRadius: 20,
            cursor: "grab",
        }}
    />
</div>

<style>
    .wrap {
        padding: 40px;
        min-height: 320px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
