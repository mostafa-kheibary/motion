<script lang="ts">
    import { motion } from "motion-s"

    import { style } from "./shared"
</script>

<motion.div animate={{
    backgroundColor: "var(--color)",
    rotate: 90,
    opacity: [0, 1],
    x: "50%",
    y: "50%",
    filter: [null, "blur(1px)"],
    "--number": 1,
}} initial={{ x: 1, y: 0 }} transition={{ duration: 1 }} {style} />
