<script lang="ts">
    import { motion } from "motion-s"

    /**
     * An example of the tween transition type
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let count = $state(0)
    function setCount(v) {
        count = typeof v === "function" ? v(count) : v
    }
    const transition = {
        type: "spring",
        duration: 0.4,
        dampingRatio: 0.4,
    };
</script>

<motion.div initial={false} animate={count === 0 || count % 3 ? { x: count * 100 } : undefined} whileHover={{ x: 100, opacity: 0.5 }} {transition} {style} onTap={() => setCount(count + 1)} />
