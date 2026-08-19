<script>
    import { motion, useMotionTemplate, useMotionValue } from "motion-s"

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const filter = useMotionTemplate`drop-shadow(${x}px ${y}px 18px rgba(0,0,0,0.45))`
</script>

<div class="wrap">
    <p>Drag — useMotionTemplate builds the drop-shadow</p>
    <motion.div
        drag
        dragMomentum={false}
        style={{
            x,
            y,
            filter,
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
        min-height: 320px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
