<script lang="ts">
    import { css, asRef } from "$lib/react-port"

    import { box, boxContainer } from "./shared"

    import gsap from "gsap"

    const ref = { current: null }
    $effect(() => {
        gsap.to(ref.current, {
            rotate: Math.random() * 360,
            backgroundColor: "#f00",
            width: Math.random() * 100 + "%",
            x: 5,
            duration: 1,
        });
    })
</script>

<div style={css(boxContainer)}><div {@attach asRef(ref)} style={css(box)} /></div>
