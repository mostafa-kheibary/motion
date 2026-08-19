<script>
    import { motion, useTime, useTransform } from "motion-s"

    const time = useTime()
    const rotate = useTransform(time, [0, 4000], [0, 360], { clamp: false })
    const hue = useTransform(time, (t) => (t / 20) % 360)
    const backgroundColor = useTransform(hue, (h) => `hsl(${h}, 80%, 70%)`)
</script>

<div class="wrap">
    <p>useTime drives rotate and hue</p>
    <motion.div
        style={{
            rotate,
            backgroundColor,
            width: 100,
            height: 100,
            borderRadius: 20,
        }}
    />
</div>

<style>
    .wrap {
        padding: 40px;
        min-height: 240px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
