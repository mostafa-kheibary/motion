<script>
    import { AnimatePresence, LayoutGroup, motion } from "motion-s"

    let open = $state(false)
</script>

<LayoutGroup>
    <motion.div
        id="panel"
        layout
        transition={{ duration: 0.6, ease: "linear" }}
        style={{ width: 200, background: "#fff", overflow: "hidden" }}
    >
        <motion.div
            id="header"
            layout
            transition={{ duration: 0.6, ease: "linear" }}
            onTap={() => (open = !open)}
            style={{ height: 60, background: "#ddd" }}
        />
        <AnimatePresence initial={false}>
            {#if open}
                <motion.div
                    id="content"
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "linear" }}
                    style={{ height: 120, background: "#bbb" }}
                />
            {/if}
        </AnimatePresence>
    </motion.div>
</LayoutGroup>
