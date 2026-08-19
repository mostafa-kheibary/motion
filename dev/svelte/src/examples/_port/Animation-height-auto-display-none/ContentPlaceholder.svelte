<script lang="ts">
    import { mix, motion } from "motion-s"

    import { paragraphs } from "./shared"

    import Paragraph from "./Paragraph.svelte"
</script>

<motion.div variants={{ collapsed: { scale: 0.8 }, open: { scale: 1 } }} transition={{ duration: 0.8 }} class="content-placeholder">
    {#each paragraphs as words, _i (_i)}
        <Paragraph {words} />
    {/each}
</motion.div>
