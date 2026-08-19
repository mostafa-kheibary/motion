<script lang="ts">
    import { useAnimation, motion } from "motion-s"

    import { css } from "$lib/react-port"

    import { count, len, col, row } from "./_port/Animation-stagger-custom/shared"

    import Cell from "./_port/Animation-stagger-custom/Cell.svelte"

    let center = $state({ x: len / 2, y: len / 2 })
    function setCenter(v) {
        center = typeof v === "function" ? v(center) : v
    }
</script>

<div>
    <div style={css({
    display: "grid",
    gridTemplateColumns: `repeat(${len}, 1fr)`,
    gridGap: 8,
    height: 320,
    width: 320,
    margin: "32px auto",
})}>
{#each Array.from(Array(count).keys()) as i, _i (_i)}
    <Cell {center} {i} onclick={() => setCenter({ x: col(i), y: row(i) })} />
{/each}
</div>
    click to ripple
</div>
