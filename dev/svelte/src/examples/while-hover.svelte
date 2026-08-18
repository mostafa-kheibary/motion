<script>
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "#fff",
        borderRadius: 20,
        cursor: "pointer",
    }
</script>

<div class="wrap">
    <p>Hover me</p>
    <motion.div
        whileHover={{ scale: 1.2, backgroundColor: "#88f", rotate: 8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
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
