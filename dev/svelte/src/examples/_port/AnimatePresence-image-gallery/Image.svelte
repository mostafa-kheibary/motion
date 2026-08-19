<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { variants } from "./shared"

    let { src, paginate, delta } = $props()
</script>

<motion.img {src} custom={delta} {variants} initial="enter" animate="center" exit="exit" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={1} transition={{
    duration: 2,
}} onDragEnd={(e, { offset, velocity }) => {
    const swipe = Math.abs(offset.x) * velocity.x;
    if (swipe < -10000) {
        paginate(1);
    }
    else if (swipe > 10000) {
        paginate(-1);
    }
}} />
