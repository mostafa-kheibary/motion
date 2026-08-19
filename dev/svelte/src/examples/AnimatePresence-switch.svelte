<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    /**
     * An example of a single-child AnimatePresence animation
     */
    const style = {
        width: 100,
        height: 100,
        background: "red",
        opacity: 1,
    };
    let key = $state("a")
    function setKey(v) {
        key = typeof v === "function" ? v(key) : v
    }
</script>

<div onclick={() => {
    setKey(key === "a" ? "b" : "a");
}}>
    <AnimatePresence initial={false} onExitComplete={() => console.log("rest")}>
        {#key key}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} style={{
    ...style,
    background: key === "a" ? "green" : "blue",
}} />
        {/key}
    </AnimatePresence>
</div>
