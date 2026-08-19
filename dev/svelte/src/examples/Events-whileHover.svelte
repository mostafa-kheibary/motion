<script lang="ts">
    import { motion } from "motion-s"

    let scale = $state(2)
    function setScale(v) {
        scale = typeof v === "function" ? v(scale) : v
    }
</script>

<motion.div whileHover={{
    opacity: 0.5,
}} onclick={() => setScale(scale + 1)} style={{ width: 100, height: 100, background: "white" }} transition={{
    type: "spring",
    mass: 1,
    damping: 10,
    stiffness: 60,
    restDelta: 0.00001,
    restSpeed: 0.00001,
}} />
