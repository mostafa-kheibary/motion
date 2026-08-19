<script lang="ts">
    import { motion } from "motion-s"

    /**
     * An example of the tween transition type
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let state = $state(false)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
    $effect(() => {
        setTimeout(() => {
            setState(true);
        }, 300);
    })
</script>

<motion.div animate={{ x: state ? 0 : 100 }} transition={{ duration: 1 }} {style} />
