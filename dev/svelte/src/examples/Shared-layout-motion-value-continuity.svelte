<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    import Component from "./_port/Shared-layout-motion-value-continuity/Component.svelte"
</script>

<div style={css({
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
})}><Component /></div>
