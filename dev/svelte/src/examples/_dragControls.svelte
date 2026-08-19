<script lang="ts">
    import { motion, useDragControls } from "motion-s"

    import { css } from "$lib/react-port"

    const container: Record<string, any> = {
        width: 200,
        height: 30,
        position: "relative",
        background: "rgba(0,0,0,0)",
    };
    const scrubber: Record<string, any> = {
        width: 200,
        height: 6,
        borderRadius: 15,
        position: "absolute",
        top: 12,
        background: "white",
    };
    const handle: Record<string, any> = {
        width: 30,
        height: 30,
        borderRadius: "50%",
        position: "absolute",
        top: 0,
        background: "red",
    };
    const dragControls = useDragControls();
</script>

<div style={css(container)} onmousedown={(e) => {
    dragControls.start(e, { snapToCursor: true });
}}>
    <div style={css(scrubber)} />
    <motion.div drag="x" dragConstraints={{ left: 0, right: 170 }} {dragControls} style={{ ...handle, x: 100 }} />
</div>
