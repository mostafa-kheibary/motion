<script lang="ts">
    import { motion, useMotionValue } from "motion-s"

    /**
     * An example of whileTap propagating through components.
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    const scale = useMotionValue(0.5);
</script>

<motion.div whileTap="pressed">
    <motion.div data-testid="child" variants={{ pressed: { scale: 1 } }} style={{ scale, ...style }} />
</motion.div>
