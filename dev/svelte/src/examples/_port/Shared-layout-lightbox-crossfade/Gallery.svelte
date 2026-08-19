<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { css } from "$lib/react-port"

    import { container, item, child } from "./shared"

    let { items, setIndex } = $props()
</script>

<ul style={css(container)}>
    {#each items as color, i (color)}
        <motion.li onclick={() => setIndex(i)} style={{ ...item, backgroundColor: color, borderRadius: 0 }} layoutId={color} id={i === 0 && "list-red"}><motion.div style={child} layoutId={`child-${color}`} /></motion.li>
    {/each}
</ul>
