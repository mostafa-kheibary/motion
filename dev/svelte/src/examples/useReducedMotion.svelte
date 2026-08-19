<script lang="ts">
    import { motion, useReducedMotion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "red",
        opacity: 1,
    };
    let isVisible = $state(false)
    function setIsVisible(v) {
        isVisible = typeof v === "function" ? v(isVisible) : v
    }
    const shouldReduceMotion = useReducedMotion();
    const transition = $derived(shouldReduceMotion ? { type: false } : { duration: 1 })
    const variants = $derived({
        visible: { opacity: 1, transition },
        hidden: { opacity: 0, transition },
    })
    $effect(() => {
        setTimeout(() => setIsVisible(!isVisible), 1500);
    })
</script>

<motion.div animate={isVisible ? "visible" : "hidden"} initial={false}><motion.div {variants} {style} /></motion.div>
