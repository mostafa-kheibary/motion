<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 300,
        height: 300,
        background: "blue",
    };
</script>

<motion.div onPanSessionStart={() => console.log("session start")} onPanStart={() => console.log("pan start")} onPan={() => console.log("pan")} onPanEnd={() => console.log("pan end")} style={styleA} />
