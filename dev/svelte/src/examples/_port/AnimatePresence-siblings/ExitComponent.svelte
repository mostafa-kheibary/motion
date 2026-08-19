<script lang="ts">
    import { motion, AnimatePresence, LayoutGroup } from "motion-s"

    import { style } from "./shared"

    let { id } = $props()
</script>

{#key id}
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} {style} {id} />
{/key}
