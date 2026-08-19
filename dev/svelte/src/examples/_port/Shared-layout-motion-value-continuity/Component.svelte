<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    import { screens } from "./shared"

    import Item from "./Item.svelte"

    let selected = $state(0)
    function setSelected(v) {
        selected = typeof v === "function" ? v(selected) : v
    }
</script>

<div style={css({
    boxSizing: "border-box",
    fontFamily: "Montserrat, sans-serif",
    fontWeight: 800,
})}>
    <ol style={css({
    listStyle: "none",
    padding: 0,
    margin: 0,
    userSelect: "none",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transform: "translateZ(0)",
})}>
        {#each screens as screen, i (i)}
            <Item {...screen} {i} {selected} {setSelected} />
        {/each}
    </ol>
</div>
