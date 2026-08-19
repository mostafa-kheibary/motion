<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    let { children } = $props()
</script>

<motion.div layoutScroll style={{
    overflow: "scroll",
    width: "calc(var(--width) / 2)",
}}>
    <motion.div layout style={{
    backgroundColor: "hsla(0, 50%, 50%)",
    position: "relative",
    width: "var(--width)",
    height: "var(--height)",
    display: "flex",
}}>
        <motion.div layout style={{
    backgroundColor: "hsla(20, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
    position: "absolute",
    top: "var(--offset)",
    left: "var(--offset)",
}} />
        <motion.div layout style={{
    backgroundColor: "hsla(60, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
}} />
        <motion.div layout style={{
    backgroundColor: "hsla(90, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
}}>{@render children?.()}</motion.div>
        <motion.div layout style={{
    backgroundColor: "hsla(120, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
    position: "absolute",
    top: "var(--offset)",
    left: "var(--offset)",
}} />
        <motion.div layout style={{
    backgroundColor: "hsla(170, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
    position: "absolute",
    top: "var(--offset)",
    left: "var(--offset)",
}}>
            <motion.div layout style={{
    backgroundColor: "hsla(220, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
    position: "absolute",
    top: "var(--offset)",
    left: "var(--offset)",
}} />
            <motion.div layout style={{
    backgroundColor: "hsla(260, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
    position: "absolute",
    top: "var(--offset)",
    left: "var(--offset)",
}}>
                <motion.div layout style={{
    backgroundColor: "hsla(300, 50%, 50%)",
    width: "var(--width)",
    height: "var(--height)",
    position: "absolute",
    top: "var(--offset)",
    left: "var(--offset)",
}} />
            </motion.div>
        </motion.div>
    </motion.div>
</motion.div>
