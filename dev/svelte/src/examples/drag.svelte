<script>
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "#fff",
        borderRadius: 20,
        cursor: "grab",
    }
</script>

<div class="wrap">
    <p>Drag me</p>
    <motion.div
        drag
        dragConstraints={{ left: 0, right: 200, top: 0, bottom: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {style}
    />
</div>

<style>
    .wrap {
        padding: 40px;
        min-height: 320px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
