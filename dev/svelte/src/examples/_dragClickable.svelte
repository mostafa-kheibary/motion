<script lang="ts">
    import { motion } from "motion-s"

    const style = {
        display: "inline-block",
        padding: 20,
        background: "#eee",
    };
    function onClick() {
        alert("click");
    }
</script>

<motion.div drag {style}>
    <p>Drag me</p>
    <button onclick={onClick}>Click me</button>
</motion.div>
