<script lang="ts">
    import { arc, motion } from "motion-s"

    import { css } from "$lib/react-port"

    let { label, x, y } = $props()
</script>

<div style={css({
    position: "absolute",
    left: x - 12,
    top: y - 12,
    width: 24,
    height: 24,
    borderRadius: 12,
    border: "2px dashed #999",
    color: "#666",
    font: "600 12px ui-sans-serif",
    display: "grid",
    placeItems: "center",
})}>{label}</div>
