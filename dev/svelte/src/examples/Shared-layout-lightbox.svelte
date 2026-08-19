<script lang="ts">
    import { motion, AnimatePresence, useIsPresent } from "motion-s"

    import type { Transition } from "motion-s"

    import { css } from "$lib/react-port"

    import { partialEase, transition, colors, background } from "./_port/Shared-layout-lightbox/shared"

    import Gallery from "./_port/Shared-layout-lightbox/Gallery.svelte"

    import SingleImage from "./_port/Shared-layout-lightbox/SingleImage.svelte"

    let index = $state(false)
    function setIndex(v) {
        index = typeof v === "function" ? v(index) : v
    }
    if (partialEase) {
        if (index === 0) {
            transition.ease = () => 0.1;
        }
        else {
            transition.ease = (t: number) => (t === 1 ? 1 : 0.9);
        }
    }
</script>

<div style={css(background)}>
    <Gallery items={colors} {setIndex} />
    <AnimatePresence>
        {#if index !== false}
            <SingleImage color={colors[index]} {setIndex} />
        {/if}
    </AnimatePresence>
</div>
