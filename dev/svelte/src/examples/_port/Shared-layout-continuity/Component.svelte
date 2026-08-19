<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { animate, styles } from "./shared"

    const [count, cycleCount] = useCycle(0, 1, 2, 3);
</script>

<motion.div initial={false} style={{
    position: "absolute",
    ...styles[count],
}} transition={{ duration: 3 }} animate={animate[count]} layoutId="box" id={`shape-${count}`} onclick={() => cycleCount()} />
