<script>
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        backgroundColor: "#ff4d6d",
        borderRadius: 20,
    }
</script>

<div class="wrap">
    <p>Color + x keyframes with custom times</p>
    <motion.div
        animate={{
            x: [0, 160, 160, 0],
            backgroundColor: ["#ff4d6d", "#7c9cff", "#3ee0a0", "#ff4d6d"],
        }}
        transition={{
            duration: 2.4,
            times: [0, 0.25, 0.7, 1],
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 0.4,
        }}
        {style}
    />
</div>

<style>
    .wrap {
        padding: 40px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
