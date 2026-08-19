<script lang="ts">
    import { mix, motion, useViewportScroll, useSpring, useTransform } from "motion-s"

    import { css } from "$lib/react-port"

    let { width } = $props()
</script>

<div class="word" style={css({ width })} />
