<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 100,
        height: 100,
        background: "white",
        borderRadius: "10px",
        position: "absolute",
    };
    let constraint = $state(0)
    function setContraint(v) {
        constraint = typeof v === "function" ? v(constraint) : v
    }
    function onDrag(event, { point }) {
        setContraint(point.x);
    }
</script>

<motion.div drag="x" dragConstraints={{
    left: constraint,
    right: constraint,
}} dragElastic dragMomentum dragTransition={{ bounceStiffness: 200, bounceDamping: 40 }} style={{ ...styleA, y: -100 }} />
<motion.div drag="x" dragElastic dragMomentum {onDrag} dragTransition={{ bounceStiffness: 200, bounceDamping: 40 }} style={{ ...styleA, y: 100 }} />
