<script lang="ts">
    import { frame, motion, useMotionValue, useSpring, useTransform } from "motion-s"

    import { spring } from "./shared"

    const dragX = useMotionValue(0);
    const dragY = useMotionValue(0);
    const dragXPX = useTransform(dragX, (v) => `${v}%`);
    const dragYPX = useTransform(dragY, (v) => `${v}%`);
    const x = useSpring(dragXPX, spring);
    const y = useSpring(dragYPX, spring);
</script>

<motion.div drag dragMomentum={false} _dragX={dragX} _dragY={dragY} style={{ width: 100, height: 100, background: "red", x, y }}>Drag</motion.div>
