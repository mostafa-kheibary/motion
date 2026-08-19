<script lang="ts">
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "rgba(255, 0, 0, 1)",
    };
</script>

<motion.div globalTapTarget whileTap="pressed">
    <motion.div variants={{
    pressed: {
        scale: 0.5,
        backgroundColor: "rgba(0, 255, 0, .5)",
    },
}} {style} />
</motion.div>
