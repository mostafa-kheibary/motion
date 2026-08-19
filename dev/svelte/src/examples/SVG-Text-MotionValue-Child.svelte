<script lang="ts">
    import { animate, motion, useMotionValue, useTransform } from "motion-s"

    import { css } from "$lib/react-port"

    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);
    let _once0 = false
    $effect(() => {
        if (_once0) return
        _once0 = true
        (() => {
        const animation = animate(count, 100, { duration: 10 });
        return animation.stop;
    })()
    })
</script>

<p>SVG</p>
<svg width="250" height="250" viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg" style={css({ border: '1px solid white' })}>
    <motion.text x={125} y={125} fontSize={40} dominantBaseline="middle" textAnchor="middle" fill="currentColor">{rounded}</motion.text>
</svg>
<p>HTML</p>
<motion.h1>{rounded}</motion.h1>
<motion.p>{rounded}</motion.p>
