<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    let state = $state(false)
    function setState(v) {
        state = typeof v === "function" ? v(state) : v
    }
</script>

<div style={css({
    display: "flex",
    width: 300,
    justifyContent: state ? "flex-end" : "flex-start",
})} onclick={() => setState(!state)}>
    <motion.svg layout viewBox="0 0 100 100" style={{ flex: "0 0 100px" }}><circle cx={50} cy={50} r={50} fill="white" /></motion.svg>
</div>
