<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    import { box, boxContainer, transition } from "./shared"
</script>

<div style={css(boxContainer)}>
    <motion.div style={box} animate={{
    rotate: Math.random() * 360,
    backgroundColor: "#f00",
    width: Math.random() * 100 + "%",
    x: 5,
}} {transition} />
</div>
