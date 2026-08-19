<script lang="ts">
    import { spring } from "framer-motion/dom"

    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    import { style } from "./_port/Animation-spring-css/shared"

    import SpringVisualiser from "./_port/Animation-spring-css/SpringVisualiser.svelte"

    let state = $state(false)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
    let duration = $state(1)
    function setDuration(v) {
        duration = typeof v === "function" ? v(duration) : v
    }
    let bounce = $state(0.2)
    function setBounce(v) {
        bounce = typeof v === "function" ? v(bounce) : v
    }
    $effect(() => {
        setTimeout(() => {
            setState(true);
        }, 300);
    })
</script>

<div style={css({
    ...style,
    transform: state ? "translateX(200px)" : "none",
    transition: "transform " + spring(duration, bounce),
})} />
<motion.div animate={{
    transform: state ? "translateX(200px)" : "translateX(0)",
}} transition={{
    visualDuration: duration,
    bounce,
    type: "spring",
}} {style} />
<SpringVisualiser transition={{
    duration,
    type: "spring",
    bounce,
    durationBasedSpring: true,
}} />
<input type="range" min="0" max="1" step="0.01" value={bounce} onchange={(e) => setBounce(Number(e.target.value))} />
<input type="range" min="0" max="10" step="0.1" value={duration} onchange={(e) => setDuration(Number(e.target.value))} />
