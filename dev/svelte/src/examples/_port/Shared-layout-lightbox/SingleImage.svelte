<script lang="ts">
    import { motion, AnimatePresence, useIsPresent } from "motion-s"

    import type { Transition } from "motion-s"

    import { css } from "$lib/react-port"

    import { transition, overlay, singleImageContainer, singleImage, child } from "./shared"

    let { color, setIndex } = $props()

    const isPresent = useIsPresent();
</script>

<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{
    ...overlay,
    pointerEvents: isPresent ? "auto" : "none",
}} id="overlay" {transition} onclick={() => setIndex(false)} />
<div style={css(singleImageContainer)}>
    <motion.div id="parent" layoutId={color} style={{
    ...singleImage,
    backgroundColor: "#fff",
    borderRadius: 50,
}} {transition}>
        <motion.div style={{ ...child, backgroundColor: "black" }} id="child" layoutId={`child-${color}`} {transition} />
    </motion.div>
</div>
