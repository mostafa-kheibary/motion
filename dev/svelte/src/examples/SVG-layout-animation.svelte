<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { css } from "$lib/react-port"

    const transition = {
        type: "spring",
        stiffness: 2,
        damping: 15,
    };
    const container: Record<string, any> = {
        width: 500,
        height: 500,
        border: "2px solid white",
        borderRadius: 20,
        position: "absolute",
        background: "rgba(0,0,0,0.3)",
    };
    const [isOpen, toggleOpen] = useCycle(true, false);
</script>

<motion.div layout {transition} style={{
    ...container,
    left: isOpen ? 50 : "auto",
    right: isOpen ? "auto" : 50,
}}>
    <svg viewBox="0 0 500 500" style={css({
    width: 500,
    height: 500,
})}>
        <motion.circle cx={isOpen ? 100 : 400} cy={isOpen ? 100 : 400} r={50} fill={"white"} drag layout {transition} onDragStart={() => toggleOpen()} />
    </svg>
</motion.div>
