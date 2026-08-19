<script lang="ts">
    import { motion } from "motion-s"

    /**
     * This demonstrates child scale correction working through a muggle motion
     * component.
     */
    const transition = { duration: 10 };
    let isOn = $state(false)
    function setIsOn(v) {
        isOn = typeof v === "function" ? v(isOn) : v
    }
    $effect(() => {
        isOn && setTimeout(() => setIsOn(isOn), 500);
    })
</script>

<motion.div layout onclick={() => setIsOn(!isOn)} {transition} style={{
    background: "white",
    width: isOn ? "500px" : "200px",
    height: isOn ? "500px" : "200px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
}}>
    <motion.div>
        <motion.div layout {transition} style={{
    background: "red",
    width: "100px",
    height: "100px",
}} />
    </motion.div>
</motion.div>
