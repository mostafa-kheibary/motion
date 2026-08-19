<script lang="ts">
    import { AnimatePresence, LayoutGroup, motion } from "motion-s"

    let { i } = $props()

    let isOpen = $state(false)
    function setIsOpen(v) {
        isOpen = typeof v === "function" ? v(isOpen) : v
    }
</script>

<motion.div layout onclick={() => setIsOpen(!isOpen)} id={`container-${i}`} style={{
    backgroundColor: "rgba(214, 214, 214, 0.5)",
    padding: "20px",
    marginBottom: "20px",
    overflow: "hidden",
    borderRadius: 10,
}}>
    <motion.div id={`image-${i}`} layout style={{
    width: "40px",
    height: "40px",
    backgroundColor: "#666",
    borderRadius: "20px",
}} />
    <AnimatePresence initial={false}>
        {#if isOpen}
            <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.div style={{
    width: "200px",
    height: "8px",
    backgroundColor: "#999",
    borderRadius: "10px",
    marginTop: "12px",
}} />
                <motion.div style={{
    width: "200px",
    height: "8px",
    backgroundColor: "#999",
    borderRadius: "10px",
    marginTop: "12px",
}} />
                <motion.div style={{
    width: "200px",
    height: "8px",
    backgroundColor: "#999",
    borderRadius: "10px",
    marginTop: "12px",
}} />
            </motion.div>
        {/if}
    </AnimatePresence>
</motion.div>
