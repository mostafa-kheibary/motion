<script>
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        backgroundColor: "#fff",
        borderRadius: 0,
    }
</script>

<div class="wrap">
    <p>Array values are keyframes — scale, rotate, radius</p>
    <motion.div
        animate={{
            scale: [1, 2, 2, 1, 1],
            rotate: [0, 0, 180, 180, 0],
            borderRadius: ["0%", "0%", "50%", "50%", "0%"],
        }}
        transition={{
            duration: 2,
            ease: "easeInOut",
            times: [0, 0.2, 0.5, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 1,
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
