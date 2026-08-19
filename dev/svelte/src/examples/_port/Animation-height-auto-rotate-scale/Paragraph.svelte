<script lang="ts">
    import { motion, mix } from "motion-s"

    import Word from "./Word.svelte"

    let { words } = $props()
</script>

<div class="paragraph">
    {#each words as width, _i (_i)}
        <Word {width} />
    {/each}
</div>
