<script lang="ts">
    import { motion } from "motion-s"

    import { child } from "./shared"

    let state = $state(false)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
    $effect(() => {
        const timer = setTimeout(() => setState(!state), 500);
        return () => clearTimeout(timer);
    })
</script>

<motion.div layout style={{
    ...child,
    background: "blue",
    position: "relative",
    left: state ? "100px" : "0",
}} />
