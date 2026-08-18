<script>
    import { motion } from "../../render/components/motion/proxy"

    let { x, on } = $props()
</script>

<motion.div
    animate={on ? { x: 100 } : { x: 0 }}
    transition={{ type: false }}
    style={{ x }}
/>
