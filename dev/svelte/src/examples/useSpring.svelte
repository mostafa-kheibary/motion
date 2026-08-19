<script lang="ts">
    import { frame, motion, useMotionValue, useSpring, useTransform } from "motion-s"

    import { css } from "$lib/react-port"

    import DragExample from "./_port/useSpring/DragExample.svelte"

    import RerenderExample from "./_port/useSpring/RerenderExample.svelte"

    import MouseEventExample from "./_port/useSpring/MouseEventExample.svelte"
</script>

<div style={css({ display: "flex", gap: 100 })}>
    <DragExample />
    <MouseEventExample />
    <RerenderExample />
</div>
