<script>
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "white",
    }
</script>

<motion.div animate={{ x: 100, scale: 2 }} {style} />
