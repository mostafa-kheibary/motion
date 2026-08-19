<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    const dragContainer = {
        width: "50%",
        height: "60vh",
        background: "#F30552",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "10px",
        transform: "scale(1.2)",
    };
    const draggable = {
        width: 100,
        height: 100,
        background: "white",
        borderRadius: "10px",
    };
    const ref = { current: null }
</script>

<MotionConfig transformPagePoint={({ x, y }) => ({
    x: x / 1.2,
    y: y / 1.2,
})}>
    <motion.div ref={ref} style={dragContainer}><motion.div drag dragConstraints={ref} dragElastic={0.2} style={draggable} /></motion.div>
</MotionConfig>
