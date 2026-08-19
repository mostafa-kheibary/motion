<script lang="ts">
    import { motion } from "motion-s"

    const dragContainer = {
        width: "400px",
        height: "100px",
        background: "#F30552",
        borderRadius: "10px",
    };
    const draggable = {
        width: 1000,
        height: 100,
        background: "white",
        borderRadius: "10px",
        opacity: 0.5,
    };
    const ref = { current: null }
</script>

<motion.div ref={ref} style={dragContainer}>
    <motion.div drag="x" dragConstraints={ref} dragElastic={0.2} style={draggable} />
</motion.div>
