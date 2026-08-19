<script lang="ts">
    import { motion } from "motion-s"

    const big = {
        width: 400,
        height: 400,
        backgroundColor: "white",
    };
    const small = {
        width: 200,
        height: 200,
        backgroundColor: "white",
        boxShadow: "10px 15px 5px red",
    };
    let isOn = $state(false)
    function setIsOn(v) {
        isOn = typeof v === "function" ? v(isOn) : v
    }
</script>

<motion.div layout initial={{ borderRadius: 20, boxShadow: "10px 10px 20px #000" }} transition={{
    boxShadow: {
        duration: 0.5,
        repeat: Infinity,
        repeatType: "reverse",
    },
    default: { duration: 2 },
}} style={!isOn ? big : small} onclick={() => setIsOn(!isOn)} />
