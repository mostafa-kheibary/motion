<script lang="ts">
    import { AnimatePresence, motion, stagger } from "motion-s"

    /**
     * An example of AnimatePresence with exit defined as a variant through a tree.
     */
    const style = {
        width: 200,
        height: 200,
        background: "white",
        opacity: 1,
    };
    const item = {
        width: 100,
        height: 100,
        background: "red",
    };
    const itemVariants = {
        open: { opacity: 1 },
        closed: { opacity: 0 },
    };
    const listVariants = {
        open: {
            opacity: 1,
            transition: { delayChildren: stagger(1), when: "beforeChildren" },
        },
        closed: {
            opacity: 0,
            transition: {
                when: "afterChildren",
                delayChildren: stagger(0.3, { from: "last" }),
            },
        },
    };
    let isVisible = $state(true)
    function setVisible(v) {
        isVisible = typeof v === "function" ? v(isVisible) : v
    }
    $effect(() => {
        setTimeout(() => {
            setVisible(!isVisible);
        }, 3000);
    })
</script>

<AnimatePresence initial={false} onExitComplete={() => console.log("rest")}>
    {#if isVisible}
        <motion.ul initial={"closed"} exit={"closed"} animate="open" variants={listVariants} transition={{ duration: 1 }} {style}>
            <motion.li variants={itemVariants} style={item}>Test</motion.li>
            <motion.li variants={itemVariants} style={item}>Test</motion.li>
            <motion.li variants={itemVariants} style={item}>Test</motion.li>
        </motion.ul>
    {/if}
</AnimatePresence>
