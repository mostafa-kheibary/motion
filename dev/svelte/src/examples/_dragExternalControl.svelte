<script lang="ts">
    import { motion } from "motion-s"

    const style = {
        width: 300,
        height: 300,
        background: "white",
        borderRadius: "10px",
    };
    let dragOriginEvent = $state(null)
    function setDragOriginEvent(v) {
        dragOriginEvent = typeof v === "function" ? v(dragOriginEvent) : v
    }
</script>

<motion.div {dragOriginEvent} drag="x" dragConstraints={{ left: -100, right: 100 }}>
    <motion.div {style} onTapStart={(e) => setDragOriginEvent(e)} onTapCancel={() => setDragOriginEvent(null)} onTap={() => setDragOriginEvent(null)} />
    <motion.div {style} onTapStart={(e) => setDragOriginEvent(e)} onTapCancel={() => setDragOriginEvent(null)} onTap={() => setDragOriginEvent(null)} />
</motion.div>
