<script lang="ts">
    import { motion, AnimatePresence, LayoutGroup } from "motion-s"

    import { transition, styles } from "./shared"

    let { list, onItemClick, backgroundColor } = $props()
</script>

<motion.ul layout style={styles.list} drag {transition}>
    <AnimatePresence>
        {#each list as id, _i (id)}
            <motion.li style={{ ...styles.item, backgroundColor, z: 2 }} layoutId={id} id={"list-" + id} onclick={() => onItemClick(id)} {transition} />
        {/each}
    </AnimatePresence>
</motion.ul>
