<script lang="ts">
    import { motion, useMotionValue } from "motion-s"

    let { i } = $props()

    const rotate = useMotionValue(0);
</script>

<motion.div initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} style={{
    rotate,
    background: `hsla(${i * 10}, 100%, 50%, 1)`,
    width: 100,
    height: 100,
}} />
