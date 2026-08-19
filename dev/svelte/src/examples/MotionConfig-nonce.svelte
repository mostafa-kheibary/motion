<script lang="ts">
    import { motion, MotionConfig, AnimatePresence } from "motion-s"

    /**
     * An example of a nonce prop on MotionConfig
     */
    const styleA = {
        width: 100,
        height: 100,
        background: "white",
        borderRadius: 20,
    };
    const styleB = {
        width: 100,
        height: 100,
        background: "blue",
        borderRadius: 20,
    };
    let toggle = $state(false)
    function setToggle(v) {
        toggle = typeof v === "function" ? v(toggle) : v
    }
</script>

<MotionConfig nonce="abc123">
    <AnimatePresence mode="popLayout">
        {#if toggle}
            <motion.div initial={{
    opacity: 0,
}} animate={{
    opacity: 1,
}} exit={{
    opacity: 0,
}} transition={{
    duration: 1,
}} style={styleA}>A</motion.div>
        {:else}
            <motion.div initial={{
    opacity: 0,
}} animate={{
    opacity: 1,
}} exit={{
    opacity: 0,
}} transition={{
    duration: 1,
}} style={styleB}>B</motion.div>
        {/if}
    </AnimatePresence>
    <button onclick={() => setToggle((prev) => !prev)}>Switch</button>
</MotionConfig>
