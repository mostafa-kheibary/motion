<script lang="ts">
    import { mix, motion, useViewportScroll, useSpring, useTransform } from "motion-s"

    import { paragraphs } from "./shared"

    import Word from "./Word.svelte"

    import Paragraph from "./Paragraph.svelte"
</script>

<div class="content-placeholder">
    <div class="header">
        <Word width={75} />
        <Word width={245} />
        <Word width={120} />
    </div>
    {#each paragraphs as words, _i (_i)}
        <Paragraph {words} />
    {/each}
</div>
