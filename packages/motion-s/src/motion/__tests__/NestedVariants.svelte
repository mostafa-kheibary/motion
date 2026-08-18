<script>
    import { motion } from "../../render/components/motion/proxy"

    let { x } = $props()
</script>

<motion.div
    animate="visible"
    variants={{
        visible: { opacity: 1, transition: { type: false } },
    }}
>
    <motion.div
        variants={{
            visible: { x: 50, transition: { type: false } },
        }}
        style={{ x }}
    />
</motion.div>
