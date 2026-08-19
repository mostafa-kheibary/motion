<script lang="ts">
    import { motion, useDragControls } from "motion-s"

    import { css } from "$lib/react-port"

    /**
     * This is an example of triggering drag from an external element using useDragControls
     */
    const container = {
        width: 200,
        height: 200,
        background: "rgba(255,255,255,0.5)",
        borderRadius: 20,
        margin: 20,
    };
    const child = {
        width: "50vw",
        height: 300,
        background: "white",
        borderRadius: 20,
    };
    const dragControls = useDragControls();
</script>

<div style={css(container)} onpointerdown={(e) => dragControls.start(e)} />
<motion.div drag {dragControls} onDrag={() => console.log("onDrag")} onDragStart={() => console.log("onDragStart")} onDragEnd={() => console.log("onDragEnd")} whileTap={{ scale: 0.95 }} style={child} />
