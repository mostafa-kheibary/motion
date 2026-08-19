<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 300,
        height: 300,
        background: "white",
        borderRadius: "10px",
    };
</script>

<motion.div drag dragConstraints={{ left: 0, right: 400 }} style={styleA} />
