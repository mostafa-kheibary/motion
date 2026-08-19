<script>
    import { motion } from "../../render/components/motion/proxy"

    let { x, label } = $props()
</script>

<motion.div
    initial={false}
    animate={label}
    variants={{
        a: { transition: { type: false } },
        b: { transition: { type: false } },
    }}
>
    <motion.div
        variants={{
            a: { x: 0, transition: { type: false } },
            b: { x: 100, transition: { type: false } },
        }}
        style={{ x }}
    />
</motion.div>
