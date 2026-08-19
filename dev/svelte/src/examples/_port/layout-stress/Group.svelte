<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { baseStyles, baseOffset } from "./shared"

    let { children } = $props()
</script>

<motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(0, 50%, 50%)",
    position: "relative",
    display: "flex",
}}>
    <motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(20, 50%, 50%)",
    position: "absolute",
    top: baseOffset,
    left: baseOffset,
}} />
    <motion.div layout style={{
    width: baseOffset,
    height: baseOffset,
    backgroundColor: "hsla(60, 50%, 50%)",
}} />
    <motion.div layout style={{
    width: baseOffset,
    height: baseOffset,
    backgroundColor: "hsla(90, 50%, 50%)",
}}>{@render children?.()}</motion.div>
    <motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(120, 50%, 50%)",
    position: "absolute",
    top: baseOffset,
    left: baseOffset,
}} />
    <motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(170, 50%, 50%)",
    position: "absolute",
    top: baseOffset,
    left: baseOffset,
}}>
        <motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(220, 50%, 50%)",
    position: "absolute",
    top: baseOffset,
    left: baseOffset,
}} />
        <motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(260, 50%, 50%)",
    position: "absolute",
    top: baseOffset,
    left: baseOffset,
}}>
            <motion.div layout style={{
    ...baseStyles,
    backgroundColor: "hsla(300, 50%, 50%)",
    position: "absolute",
    top: baseOffset,
    left: baseOffset,
}} />
        </motion.div>
    </motion.div>
</motion.div>
