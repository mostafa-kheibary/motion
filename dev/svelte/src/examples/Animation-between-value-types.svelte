<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { css } from "$lib/react-port"

    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    const stretch: Record<string, any> = {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        inset: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    };
    const [width, nextWidth] = useCycle(0, "100%", "calc(50% + 100px)");
</script>

<div style={css(stretch)} onclick={() => nextWidth()}>
    <motion.div initial={false} animate={{ width }} transition={{ duration: 5 }} {style} />
</div>
