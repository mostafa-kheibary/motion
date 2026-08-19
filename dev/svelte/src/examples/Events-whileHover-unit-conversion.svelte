<script lang="ts">
    import { motion } from "motion-s"

    /**
     * An example of using whileHover to convert between different value types
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    const container = {
        hidden: { width: 10 },
        visible: {
            width: "100%",
        },
    };
</script>

<motion.div variants={container} initial="hidden" whileHover="visible" {style} />
