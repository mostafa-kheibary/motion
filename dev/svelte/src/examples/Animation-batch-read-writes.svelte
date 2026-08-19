<script lang="ts">
    import { MotionConfig, motion } from "motion-s"

    import { css } from "$lib/react-port"

    const style = {
        width: 100,
        height: 100,
        backgroundColor: "#f00",
        x: 0,
        borderRadius: 20,
        color: "rgba(0,0,0,0)",
    };
    window.MotionHandoffAnimation = () => 0;
</script>

<MotionConfig transition={{ duration: 2 }}>
    <div style={css({ "--a": "#00F", "--b": "360deg", "--c": "100px" } as any)}>
        <motion.div animate={{ backgroundColor: "var(--a)" }} {style}>a</motion.div>
        <motion.div animate={{ y: 100 }} {style}>a</motion.div>
        <svg><motion.circle /></svg>
        <motion.div animate={{ opacity: 0.5 }} {style}>a</motion.div>
        <motion.div animate={{ rotate: "var(--b)", top: "200px" }} {style}>a</motion.div>
        <svg><motion.circle /></svg>
        <motion.div animate={{ x: "var(--c)" }} {style}>a</motion.div>
    </div>
</MotionConfig>
