<script lang="ts">
    import { MotionConfig, motion } from "motion-s"

    /**
     * An example of the tween transition type
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let state = $state(true)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
</script>

<MotionConfig transition={{ duration: 1 }}>
    <motion.div initial={{ display: "block" }} animate={{
    display: state ? "block" : "none",
    visibility: state ? "visible" : "hidden",
    opacity: state ? 1 : 0.2,
}} onUpdate={(latest: any) => console.log(latest)} {style} />
    <button onclick={() => setState(!state)}>Toggle</button>
</MotionConfig>
