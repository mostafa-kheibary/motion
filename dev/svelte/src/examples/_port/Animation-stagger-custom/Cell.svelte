<script lang="ts">
    import { useAnimation, motion } from "motion-s"

    import { css, distance2D } from "$lib/react-port"

    import { max, col, row, stagger } from "./shared"

    let { center, i, onClick } = $props()

    const x = $derived(col(i))
    const y = $derived(row(i))
    const d = $derived(distance2D({ x, y }, center))
    const n = $derived(Math.max(d / max, 0.05) // normalized
    )
    const animation = useAnimation();
    const animate = async () => {
        await animation.start({
            scale: 1,
            y: 0,
            opacity: 1,
            transition: { duration: 0.15 },
        });
        await animation.start({
            scale: Math.min(1, 0.2 + n),
            y: Math.max(0, (0.5 - n) * 50),
            opacity: 0.5,
            transition: {
                delay: d * stagger,
                type: "tween",
                ease: "easeInOut",
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
            },
        });
    };
    $effect(() => {
        animate();
    })
</script>

<div style={css({ height: "100%", width: "100%" })} onclick={onClick}>
    <motion.div style={{
    height: "100%",
    width: "100%",
    borderRadius: "50%",
    background: "white",
}} animate={animation} />
</div>
