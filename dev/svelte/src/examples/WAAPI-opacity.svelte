<script lang="ts">
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let opacity = $state(1)
    function setOpacity(v) {
        opacity = typeof v === "function" ? v(opacity) : v
    }
</script>

<motion.div initial={{ opacity: 1 }} animate={{ opacity }} onclick={() => setOpacity(opacity === 1 ? 0 : 1)} transition={{ duration: 0.5 }} {style} />
