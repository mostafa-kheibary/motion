<script lang="ts">
    import { motion, useCycle } from "motion-s"

    const [x, cycleX] = useCycle(0, "calc(3 * var(--width))");
</script>

<motion.div initial={false} animate={{ x }} transition={{ duration: 5, ease: () => 0.5 }} style={{
    width: 100,
    height: 100,
    background: "white",
    "--width": "100px",
}} onclick={() => cycleX()} />
