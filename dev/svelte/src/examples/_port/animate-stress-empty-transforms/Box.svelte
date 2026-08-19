<script lang="ts">
    import { motion, useMotionValue } from "motion-s"

    let { i } = $props()

    const y = useMotionValue(0);
    const rotate = useMotionValue(0);
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);
    const scaleX = useMotionValue(1);
    const scaleY = useMotionValue(1);
    const skewX = useMotionValue(0);
    const skewY = useMotionValue(0);
</script>

<motion.div initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} style={{
    y,
    rotate,
    rotateX,
    rotateY,
    scaleX,
    scaleY,
    skewX,
    skewY,
    background: `hsla(${i * 10}, 100%, 50%, 1)`,
    width: 100,
    height: 100,
}} />
