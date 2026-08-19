<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 300,
        height: 300,
        background: "blue",
    };
    const styleB = {
        width: 100,
        height: 100,
        background: "red",
    };
</script>

<motion.div drag style={styleA}><motion.div drag style={styleB} /></motion.div>
