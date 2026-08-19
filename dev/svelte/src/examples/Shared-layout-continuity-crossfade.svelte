<script lang="ts">
    import { motion, useCycle, AnimatePresence } from "motion-s"

    import { css } from "$lib/react-port"

    import Component from "./_port/Shared-layout-continuity-crossfade/Component.svelte"
</script>

<div style={css({
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
})}><Component /></div>
