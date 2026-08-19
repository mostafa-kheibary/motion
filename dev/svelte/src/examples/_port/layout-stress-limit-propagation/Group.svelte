<script lang="ts">
    import { LayoutGroup, motion, MotionConfig } from "motion-s"

    let { children } = $props()
</script>

<motion.div layout style={{
    backgroundColor: "hsla(0, 50%, 50%)",
    position: "relative",
    width: "var(--width)",
    height: "var(--height)",
    display: "flex",
}}>
    <motion.div layout style={{
    backgroundColor: "hsla(20, 50%, 50%)",
    width: "100px",
    height: "100px",
    position: "absolute",
    top: "0px",
    left: "0px",
}} />
    <motion.div layout style={{
    backgroundColor: "hsla(60, 50%, 50%)",
    width: "100px",
    height: "100px",
}} />
    <motion.div layout style={{
    backgroundColor: "hsla(90, 50%, 50%)",
    width: "100px",
    height: "100px",
}}>{@render children?.()}</motion.div>
    <motion.div layout style={{
    backgroundColor: "hsla(120, 50%, 50%)",
    width: "100px",
    height: "100px",
    position: "absolute",
    top: "0px",
    left: "0px",
}} />
    <motion.div layout style={{
    backgroundColor: "hsla(170, 50%, 50%)",
    width: "100px",
    height: "100px",
    position: "absolute",
    top: "0px",
    left: "0px",
}}>
        <motion.div layout style={{
    backgroundColor: "hsla(220, 50%, 50%)",
    width: "100px",
    height: "100px",
    position: "absolute",
    top: "0px",
    left: "0px",
}} />
        <motion.div layout style={{
    backgroundColor: "hsla(260, 50%, 50%)",
    width: "100px",
    height: "100px",
    position: "absolute",
    top: "0px",
    left: "0px",
}}>
            <motion.div layout style={{
    backgroundColor: "hsla(300, 50%, 50%)",
    width: "100px",
    height: "100px",
    position: "absolute",
    top: "0px",
    left: "0px",
}}>{@render children?.()}</motion.div>
        </motion.div>
    </motion.div>
</motion.div>
