<script lang="ts">
    import { motion } from "motion-s"

    let open = $state(true)
    function setOpen(v) {
        open = typeof v === "function" ? v(open) : v
    }
</script>

<div>
    {#if open}
        <motion.div style={{
    position: "absolute",
    backgroundColor: "black",
    width: "10px",
    height: "10px",
}} animate={{ left: [0, 100, 0] }} transition={{
    duration: 1,
    repeat: Infinity,
    times: [0, 0.5, 1],
    ease: "easeInOut",
}}></motion.div>
    {/if}
    <button onclick={() => setOpen(false)}>Disable animation</button>
</div>
