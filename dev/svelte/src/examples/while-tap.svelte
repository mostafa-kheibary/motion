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
    <p>Hold to press</p>
    <motion.div
        whileTap={{ scale: 0.8, backgroundColor: "#0f8" }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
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
