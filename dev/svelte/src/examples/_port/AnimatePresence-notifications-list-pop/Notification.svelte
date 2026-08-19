<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { remove } from "./shared"

    let { id, notifications, setNotifications, style, ref } = $props()
</script>

<motion.li ref={ref} {id} layout drag="x" dragConstraints={{ left: 0, right: 0 }} initial={{ opacity: 0, y: 50, scale: 0 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{
    opacity: 0,
    scale: 0.5,
    transition: { duration: 0.2 },
}} onDrag={(e, { offset }) => {
    offset.x > 50 && setNotifications(remove(notifications, id));
}} onclick={() => setNotifications(remove(notifications, id))} {style} />
