<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    let { children, expanded, } = $props()
</script>

<motion.div layout style={{
    backgroundColor: "hsla(0, 50%, 50%)",
    position: "relative",
    width: "100px",
    height: "200px",
    display: "flex",
}} animate={{ x: expanded ? 100 : 0 }}>
    <motion.div layout style={{
    backgroundColor: "hsla(20, 50%, 50%)",
    width: "100px",
    height: "200px",
    position: "absolute",
    top: "0px",
    left: "0px",
}} />
    <motion.div layout style={{
    backgroundColor: "hsla(60, 50%, 50%)",
    width: "100px",
    height: "200px",
}} />
    <motion.div layout style={{
    backgroundColor: "hsla(90, 50%, 50%)",
    width: "100px",
    height: "200px",
}}>{@render children?.()}</motion.div>
    <motion.div layout style={{
    backgroundColor: "hsla(120, 50%, 50%)",
    width: "100px",
    height: "200px",
    position: "absolute",
    top: "0px",
    left: "0px",
}} />
    <motion.div layout style={{
    backgroundColor: "hsla(170, 50%, 50%)",
    width: "100px",
    height: "200px",
    position: "absolute",
    top: "0px",
    left: "0px",
}}>
        <motion.div layout style={{
    backgroundColor: "hsla(220, 50%, 50%)",
    width: "100px",
    height: "200px",
    position: "absolute",
    top: "0px",
    left: "0px",
}} />
        <motion.div layout style={{
    backgroundColor: "hsla(260, 50%, 50%)",
    width: "100px",
    height: "200px",
    position: "absolute",
    top: "0px",
    left: "0px",
}}>
            <motion.div layout style={{
    backgroundColor: "hsla(300, 50%, 50%)",
    width: expanded ? "500px" : "200px",
    height: expanded ? "500px" : "200px",
    position: "absolute",
    top: expanded ? "100px" : "0px",
    left: expanded ? "100px" : "0px",
}} />
        </motion.div>
    </motion.div>
</motion.div>
