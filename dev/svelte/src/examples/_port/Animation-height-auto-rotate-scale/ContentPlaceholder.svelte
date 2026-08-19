<script lang="ts">
    import { motion, mix } from "motion-s"

    import { paragraphs } from "./shared"

    import Paragraph from "./Paragraph.svelte"
</script>

<motion.div transition={{ duration: 0.8 }} class="content-placeholder">
    {#each paragraphs as words, _i (_i)}
        <Paragraph {words} />
    {/each}
</motion.div>
