<script lang="ts">
    import { spring } from "framer-motion/dom"

    import { motion } from "motion-s"

    import { height, width, margin } from "./shared"

    let { transition } = $props()

    const { duration, bounce } = {
        duration: transition.duration * 1000,
        bounce: transition.bounce,
    };
    const springResolver = spring({
        bounce,
        visualDuration: duration,
        keyframes: [0, 1],
    });
    let curveLine = `M${margin} ${margin + height}`;
    let perceptualMarker = "";
    const step = 10;
    for (let i = 0; i <= width; i++) {
        const t = i * step;
        if (t > duration && perceptualMarker === "") {
            perceptualMarker = `M${margin + i} ${margin} L${margin + i} ${margin + height}`;
        }
        curveLine += `L${margin + i} ${margin + (height - springResolver.next(t).value * (height / 2))}`;
    }
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={width + margin * 2} height={height + margin * 2}>
    <path d={curveLine} fill="transparent" strokeWidth="2" stroke="#AAAAAA" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d={perceptualMarker} fill="transparent" strokeWidth="2" stroke="#AAAAAA" strokeLinecap="round" strokeLinejoin="round"></path>
</svg>
