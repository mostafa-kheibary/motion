<script lang="ts">
    import { frame, motion, useMotionValue, useSpring, useTransform } from "motion-s"

    import { spring } from "./shared"

    let _state = $state({ x: 0, y: 0 })
    function setMousePosition(v) {
        _state = typeof v === "function" ? v(_state) : v
    }
    const x = $derived(_state.x)
    const y = $derived(_state.y)
    const updateMousePosition = { current: (e) => {
        frame.postRender(() => setMousePosition({ x: e.clientX, y: e.clientY }));
    } }
    const size = 40;
    const ref = { current: null }
</script>

<motion.div ref={ref} animate={{ x, y }} transition={spring} style={{
    width: 100,
    height: 100,
    background: "green",
    position: "absolute",
    inset: 0,
}} onTapStart={() => {
    window.addEventListener("mousemove", updateMousePosition.current);
}} onTap={() => {
    window.removeEventListener("mousemove", updateMousePosition.current);
}} onTapCancel={() => {
    window.removeEventListener("mousemove", updateMousePosition.current);
}}>Rerender</motion.div>
