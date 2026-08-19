<script lang="ts">
    import { motion } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let state = $state(false)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
</script>

<motion.div initial={{ backgroundColor: "#00f" }} animate={{ backgroundColor: state ? "#00f" : "#f00" }} onclick={() => setState(!state)} transition={{ duration: 1 }} {style} />
