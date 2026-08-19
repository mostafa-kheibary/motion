<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css, wrap } from "$lib/react-port"

    let { children } = $props()

    let expanded = $state(false)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
    const containerStyles = $derived({
        display: "flex",
        flexWrap: "wrap",
        width: "1000px",
        height: "4000px",
        overflow: "hidden",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        "--width": expanded ? "500px" : "200px",
        "--height": expanded ? "500px" : "200px",
        "--offset": expanded ? "100px" : "0px",
    })
</script>

<div style={css(containerStyles)} onclick={() => {
    setExpanded(!expanded);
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
    width: "var(--offset)",
    height: "var(--offset)",
}} />
        <motion.div layout style={{
    backgroundColor: "hsla(90, 50%, 50%)",
    width: "var(--offset)",
    height: "var(--offset)",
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
</div>
