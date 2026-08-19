<script lang="ts">
    import { arc, motion } from "motion-s"

    import { css } from "$lib/react-port"

    let { label, value, options, onChange, } = $props()
</script>

<div style={css({ marginBottom: 12 })}>
    <div style={css({ font: "500 13px ui-sans-serif", marginBottom: 4 })}>{label}</div>
    <div style={css({ display: "flex", gap: 6 })}>
        {#each options as opt, _i (opt)}
            <button onclick={() => onChange(opt)} style={css({
    padding: "4px 10px",
    borderRadius: 4,
    border: "1px solid #ccc",
    background: opt === value ? "#222" : "#fff",
    color: opt === value ? "#fff" : "#222",
    font: "500 12px ui-sans-serif",
    cursor: "pointer",
})}>{opt}</button>
        {/each}
    </div>
</div>
