<script lang="ts">
    import { motion, useCycle } from "motion-s"

    /**
     * This example demonstrates that nested components automatically factor in parent size deltas
     */
    const transition = { duration: 3, ease: "circIn" };
    const parent = {
        position: "absolute",
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    };
    const openParent = {
        ...parent,
        width: 400,
        height: 400,
        left: 400,
        top: 0,
        alignItems: "flex-end",
        justifyContent: "flex-end",
    };
    const closedParent = {
        ...parent,
        width: 200,
        height: 200,
        left: 0,
        top: 0,
        alignItems: "flex-start",
        justifyContent: "flex-start",
    };
    const child = {
        width: 150,
        height: 150,
        backgroundColor: "blue",
        display: "flex",
    };
    const openChild = {
        ...child,
        alignItems: "center",
        justifyContent: "center",
    };
    const closedChild = {
        ...child,
        alignItems: "flex-start",
        justifyContent: "flex-start",
    };
    const [isOpen, toggleIsOpen] = useCycle(true, false);
    const childStyles = $derived(isOpen ? openChild : closedChild)
</script>

<motion.div layout {transition} style={isOpen ? openParent : closedParent} onclick={() => toggleIsOpen()} onLayoutAnimationStart={() => console.log("start")} onLayoutAnimationComplete={() => console.log("complete")} id="parent">
    <motion.div layout {transition} style={childStyles} id="child">
        <motion.div layout {transition} style={{
    ...childStyles,
    height: "30%",
    backgroundColor: isOpen ? "yellow" : "red",
    width: isOpen ? "50%" : "100%",
}} id="yr"></motion.div>
    </motion.div>
</motion.div>
