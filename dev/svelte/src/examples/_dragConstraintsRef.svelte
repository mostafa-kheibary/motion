<script lang="ts">
    import { motion } from "motion-s"

    const dragContainer = {
        width: "50%",
        height: "60vh",
        background: "#F30552",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: "10px",
    };
    const draggable = {
        width: 100,
        height: 100,
        background: "white",
        borderRadius: "10px",
    };
    const ref = { current: null }
</script>

<motion.div ref={ref} style={dragContainer}><motion.div drag dragConstraints={ref} dragElastic={0.2} style={draggable} /></motion.div>
