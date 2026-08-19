<script lang="ts">
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let opacity = $state(1)
    function setOpacity(v) {
        opacity = typeof v === "function" ? v(opacity) : v
    }
</script>

<motion.div {style} initial="hidden" animate="show" whileHover="hover" variants={{
    show: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 1.8,
        },
    },
    hover: {
        transition: {
            staggerChildren: 0.03,
            delayChildren: 0.1,
            staggerDirection: -1,
        },
    },
}}>
    <motion.div onclick={() => setOpacity(opacity === 1 ? 0 : 1)} transition={{ duration: 0.5 }} style={{ width: 50, height: 50, background: "red" }} variants={{
    hidden: { opacity: 0 },
    show: { opacity: 1 },
    hover: {
        opacity: 0,
        transition: {
            repeat: 1,
            repeatType: "reverse",
        },
    },
}} />
</motion.div>
