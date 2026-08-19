<script lang="ts">
    import { mix, motion } from "motion-s"

    import ContentPlaceholder from "./ContentPlaceholder.svelte"

    let { i, expanded, setExpanded } = $props()

    const isOpen = $derived(i === expanded)
</script>

<motion.header initial={false} animate={{ backgroundColor: isOpen ? "#FF0088" : "#0055FF" }} onclick={() => setExpanded(isOpen ? false : i)} />
<motion.section initial="collapsed" animate={isOpen ? "open" : "collapsed"} variants={{
    open: { display: "block", opacity: 1, height: "auto" },
    collapsed: {
        opacity: 0,
        height: 0,
        transitionEnd: { display: "none" },
    },
}} transition={{ duration: 0.8, ease: [0.04, 0.62, 0.23, 0.98] }}><ContentPlaceholder /></motion.section>
