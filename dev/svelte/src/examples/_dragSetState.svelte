<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 300,
        height: 300,
        background: "white",
        borderRadius: "10px",
    };
    let state = $state(0)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
    const onDrag = () => {
        setState(state + 10);
    };
</script>

<motion.div drag="x" dragConstraints={{ left: -500, right: 500 }} dragElastic dragMomentum dragTransition={{ bounceStiffness: 200, bounceDamping: 40 }} {onDrag} style={styleA} />
