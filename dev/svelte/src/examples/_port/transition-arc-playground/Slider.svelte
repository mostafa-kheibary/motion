<script lang="ts">
    import { arc, motion } from "motion-s"

    import { css } from "$lib/react-port"

    let { label, value, min, max, step, onChange, help, } = $props()
</script>

<label style={css({ display: "block", marginBottom: 12 })}>
    <div style={css({
    display: "flex",
    justifyContent: "space-between",
    font: "500 13px ui-sans-serif",
})}>
        <span>{label}</span>
        <span style={css({ color: "#666" })}>{value.toFixed(2)}</span>
    </div>
    <input type="range" {min} {max} {step} {value} onchange={(e) => onChange(parseFloat(e.target.value))} style={css({ width: "100%" })} />
    {#if help}
        <div style={css({ font: "11px ui-sans-serif", color: "#888" })}>{help}</div>
    {/if}
</label>
