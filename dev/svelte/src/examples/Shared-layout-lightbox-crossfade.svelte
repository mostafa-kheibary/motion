<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { css } from "$lib/react-port"

    import { colors, background } from "./_port/Shared-layout-lightbox-crossfade/shared"

    import Gallery from "./_port/Shared-layout-lightbox-crossfade/Gallery.svelte"

    import SingleImage from "./_port/Shared-layout-lightbox-crossfade/SingleImage.svelte"

    let index = $state(false)
    function setIndex(v) {
        index = typeof v === "function" ? v(index) : v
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
