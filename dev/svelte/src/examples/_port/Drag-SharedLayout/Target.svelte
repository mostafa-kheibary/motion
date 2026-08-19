<script lang="ts">
    import { motion } from "motion-s"

    import type { Box } from "motion-s"

    let { onProjectionUpdate } = $props()
</script>

<motion.div style={{
    background: "rgba(255, 255, 255, 0.5)",
    width: "100px",
    height: "100px",
    borderRadius: "20px",
}}>
    <motion.div drag dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }} dragElastic={1} onLayoutMeasure={onProjectionUpdate} layoutId="a" style={{
    background: "white",
    width: "100px",
    height: "100px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
}}>
        <motion.div layoutId="dot" style={{
    background: "rgb(255, 0, 136)",
    width: "20px",
    height: "20px",
    borderRadius: "10px",
}} />
    </motion.div>
</motion.div>
