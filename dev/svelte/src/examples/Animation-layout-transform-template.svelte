<script lang="ts">
    import { motion } from "motion-s"

    let isOn = $state(false)
    function setIsOn(v) {
        isOn = typeof v === "function" ? v(isOn) : v
    }
</script>

<motion.div onclick={() => setIsOn(!isOn)} transformTemplate={(_, generated) => `translate(-50%, -50%) ${generated}`} layout style={{
    boxSizing: "border-box",
    width: "170px",
    height: "100px",
    borderRadius: "100px",
    padding: "10px",
    backgroundColor: isOn ? "#09f" : "#bbb",
}}>
    <motion.div layout style={{
    width: "80px",
    height: "80px",
    backgroundColor: "#ffffff",
    borderRadius: "200px",
    float: isOn ? "right" : "left",
}} />
</motion.div>
