<script lang="ts">
    import { motion } from "motion-s"

    let { color } = $props()
</script>

<motion.div layoutId="underline" initial={false} animate={{ backgroundColor: color }} style={{
    width: "100%",
    height: "8px",
    borderRadius: "4px",
    position: "absolute",
    bottom: "-4px",
}} />
