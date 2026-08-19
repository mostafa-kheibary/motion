<script lang="ts">
    import { frame, motion, useMotionValue, useSpring, useTransform } from "motion-s"

    import { css } from "$lib/react-port"

    const x = useMotionValue(0);
    const xSpring = useSpring(x);
</script>

<div style={css({ width: 100, height: 100, position: "relative" })}>
    <motion.div animate={{
    x: [-200, 200],
    transition: {
        duration: 1,
        repeat: Infinity,
        repeatType: "reverse",
    },
}} style={{ width: 100, height: 100, background: "lightblue", x }} />
    <motion.div style={{
    width: 100,
    height: 100,
    position: "absolute",
    top: 0,
    left: 0,
    background: "lightblue",
    opacity: 0.5,
    x: xSpring,
}} />
</div>
