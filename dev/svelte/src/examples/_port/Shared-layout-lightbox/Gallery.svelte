<script lang="ts">
    import { motion, AnimatePresence, useIsPresent } from "motion-s"

    import type { Transition } from "motion-s"

    import { css } from "$lib/react-port"

    import { transition, container, item, child } from "./shared"

    let { items, setIndex } = $props()
</script>

<ul style={css(container)}>
    {#each items as color, i (color)}
        <motion.li onclick={() => setIndex(i)} style={{ ...item, backgroundColor: color, borderRadius: 0 }} layoutId={color} {transition} id={i === 0 ? `item-parent` : undefined}>
            <motion.div style={child} id={i === 0 ? `item-child` : undefined} layoutId={`child-${color}`} {transition} />
        </motion.li>
    {/each}
</ul>
