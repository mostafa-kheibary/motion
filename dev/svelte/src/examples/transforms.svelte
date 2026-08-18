<script>
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "#fff",
        borderRadius: 20,
    }
</script>

<div class="wrap">
    <p>Transform shorthands — x, y, rotate, scale, skew</p>
    <motion.div
        animate={{
            x: 120,
            y: 40,
            rotate: 180,
            scale: 1.3,
            skewX: 8,
        }}
        transition={{
            repeat: Infinity,
            repeatType: "reverse",
        }}
        {style}
    />
</div>

<style>
    .wrap {
        padding: 40px;
        min-height: 280px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
