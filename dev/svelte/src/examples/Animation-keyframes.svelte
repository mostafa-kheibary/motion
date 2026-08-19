<script lang="ts">
    import { motion, useCycle } from "motion-s"

    /**
     * An example of the Motion keyframes syntax.
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
        x: 0,
        borderRadius: 20,
    };
    const [animate, cycle] = useCycle("a", "b");
</script>

<motion.div initial={false} {animate} variants={{
    a: { x: [0, 200] },
    b: { x: [0, 200] },
}} onclick={() => cycle()} transition={{
    duration: 2,
    easings: ["circOut", "circOut", "circOut"],
    times: [0, 0.1, 0.9, 1],
}} {style} />
