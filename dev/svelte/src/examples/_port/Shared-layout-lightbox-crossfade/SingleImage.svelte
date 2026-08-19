<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { css } from "$lib/react-port"

    import { transition, overlay, singleImageContainer, singleImage, child } from "./shared"

    let { color, setIndex } = $props()
</script>

<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={overlay} id="overlay" transition={{ duration: 2 }} onclick={() => setIndex(false)} />
<div style={css(singleImageContainer)}>
    <motion.div id="color" layoutId={color} style={{
    ...singleImage,
    backgroundColor: "#fff",
    borderRadius: 50,
}} transition={{ duration: 2 }}>
        <motion.div style={{ ...child, backgroundColor: "black" }} id="child" layoutId={`child-${color}`} transition={{ duration: 2 }} />
    </motion.div>
</div>
