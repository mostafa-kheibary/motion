<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 200,
        height: 200,
        background: "white",
        borderRadius: 20,
    };
    const ref = { current: null }
    let isTap = $state(false)
    function setTap(v) {
        isTap = typeof v === "function" ? v(isTap) : v
    }
    let isDrag = $state(false)
    function setDrag(v) {
        isDrag = typeof v === "function" ? v(isDrag) : v
    }
    let isHover = $state(false)
    function setHover(v) {
        isHover = typeof v === "function" ? v(isHover) : v
    }
    let dragCount = $state(0)
    function setDragCount(v) {
        dragCount = typeof v === "function" ? v(dragCount) : v
    }
</script>

<motion.div ref={ref} drag dragConstraints={{ left: 0, right: 100, top: 0, bottom: 100 }} dragElastic={0} whileTap={{ scale: 0.95 }} onTap={() => setTap(false)} onTapStart={() => setTap(true)} onTapCancel={() => setTap(false)} onDrag={() => setDragCount(dragCount + 1)} onDragStart={() => setDrag(true)} onDragEnd={() => setDrag(false)} onHoverStart={() => {
    console.log("hover start");
    setHover(true);
}} onHoverEnd={() => {
    console.log("hover end");
    setHover(false);
}} style={styleA} />
