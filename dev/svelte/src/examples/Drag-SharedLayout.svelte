<script lang="ts">
    import { motion } from "motion-s"

    import type { Box } from "motion-s"

    import { css } from "$lib/react-port"

    import DragDrop from "./_port/Drag-SharedLayout/DragDrop.svelte"
</script>

<div style={css({
    width: "100vw",
    height: "100vh",
    position: "absolute",
    display: "flex",
    alignItems: "stretch",
    justifyContent: "stretch",
})}><DragDrop /></div>
