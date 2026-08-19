<script lang="ts">
    import { frame, motion, useMotionValue, useSpring, useTransform } from "motion-s"

    import { spring } from "./shared"

    const xPoint = useMotionValue(0);
    const yPoint = useMotionValue(0);
    const x = useSpring(0, spring);
    const y = useSpring(0, spring);
    const ref = { current: null }
    const onMove = { current: ({ clientX, clientY }: MouseEvent) => {
        const element = ref.current!;
        x.set(clientX - element.offsetLeft - element.offsetWidth / 2);
        y.set(clientY - element.offsetTop - element.offsetHeight / 2);
    } }
    function startPointer() {
        window.addEventListener("pointermove", onMove.current);
    }
    function cancelPointer() {
        window.removeEventListener("pointermove", onMove.current);
    }
</script>

<motion.div ref={ref} style={{ width: 100, height: 100, background: "yellow", x, y }} onTapStart={startPointer} onTapCancel={cancelPointer} onTap={cancelPointer}>Mouse Event</motion.div>
