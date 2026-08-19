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
    let drag = $state(true)
    function setDragEnabled(v) {
        drag = typeof v === "function" ? v(drag) : v
    }
    const onTap = () => setDragEnabled(!drag);
</script>

<motion.div {drag} style={{ ...styleA, background: drag ? "green" : "yellow" }} />
<motion.div {onTap} style={styleB} />
