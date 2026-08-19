<script lang="ts">
    import { motion, mix } from "motion-s"

    import { styles } from "./_port/Animation-height-auto-rotate-scale/shared"

    import Accordion from "./_port/Animation-height-auto-rotate-scale/Accordion.svelte"

    let expanded = $state(0)
    function setExpanded(v) {
        expanded = typeof v === "function" ? v(expanded) : v
    }
</script>

<svelte:head>
        {@html "<style>" + (styles) + "</style>"}
    </svelte:head>
<div class="example-container">
    {#each [0, 1, 2, 3] as i, _i (_i)}
        <Accordion {i} {expanded} {setExpanded} />
    {/each}
    </div>
