<script>
    import { motion } from "../../../../render/components/motion/proxy"

    let { open = false } = $props()
</script>

<motion.div
    layoutId="box"
    data-testid="a"
    style={{ width: 40, height: 40, backgroundColor: "#fff" }}
/>
{#if open}
    <motion.div
        layoutId="box"
        data-testid="b"
        style={{ width: 80, height: 80, backgroundColor: "#fff" }}
    />
{/if}
