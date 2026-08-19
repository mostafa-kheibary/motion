<script lang="ts">
    import { motion } from "motion-s"

    import Underline from "./Underline.svelte"

    let { i, title, selected, color, setSelected } = $props()
</script>

{#key i}
<motion.li id={i.toString()} layout style={{
    listStyle: "none",
    padding: 0,
    margin: 0,
    userSelect: "none",
    fontSize: i === selected ? "64px" : "32px",
    marginLeft: "20px",
    position: "relative",
    cursor: "pointer",
    color: i === selected ? color : "#333",
}} onclick={() => setSelected(i)}>
    {#if i === selected}
        <Underline {color} />
    {/if}
    {title}
</motion.li>
{/key}
