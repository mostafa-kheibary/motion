<script lang="ts">
    import { motion, useMotionValue } from "motion-s"

    const MotionFragment = motion.create("div");
    const box = {
        width: 100,
        height: 100,
        backgroundColor: "#fff",
    };
    const backgroundColor = useMotionValue("#f00");
    let isActive = $state(true)
    function setIsActive(v) {
        isActive = typeof v === "function" ? v(isActive) : v
    }
</script>

<MotionFragment initial="initial" animate={isActive ? "to" : "initial"}>
    <motion.div>
        <motion.div variants={{
    initial: {
        backgroundColor: "#f00",
    },
    to: {
        backgroundColor: "#00f",
    },
}} onclick={() => setIsActive(!isActive)} style={{ ...box, backgroundColor }} />
    </motion.div>
</MotionFragment>
