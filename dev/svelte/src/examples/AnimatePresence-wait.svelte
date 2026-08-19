<script lang="ts">
    import { AnimatePresence, motion } from "motion-s"

    /**
     * An example of a single-child AnimatePresence animation
     */
    const style = {
        width: 100,
        height: 100,
        background: "red",
        opacity: 1,
    };
    let key = $state(0)
    function setKey(v) {
        key = typeof v === "function" ? v(key) : v
    }
</script>

<div onclick={() => {
    setKey(key + 1);
}}>
    <AnimatePresence initial={false} mode="wait" onExitComplete={() => console.log("rest")}>
        {#key key}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} style={{
    ...style,
    background: `hsla(${key * 15}, 100%, 50%, 1)`,
}} />
        {/key}
    </AnimatePresence>
</div>
