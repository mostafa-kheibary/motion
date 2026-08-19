<script lang="ts">
    import { mix, motion, useElementScroll, useSpring } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    import ContentPlaceholder from "./ContentPlaceholder.svelte"

    let isComplete = $state(false)
    function setIsComplete(v) {
        isComplete = typeof v === "function" ? v(isComplete) : v
    }
    const containerRef = { current: null }
    const { scrollYProgress } = useElementScroll(containerRef)
    // const yRange = useTransform(scrollYProgress, [0, 0.9], [0, 1])
    // const pathLength = useSpring(yRange, {
    //     stiffness: 100,
    //     damping: 30,
    //     restDelta: 0.001,
    // })
    // const { scrollYProgress } = useScroll();
    ;
    // const yRange = useTransform(scrollYProgress, [0, 0.9], [0, 1])
    // const pathLength = useSpring(yRange, {
    //     stiffness: 100,
    //     damping: 30,
    //     restDelta: 0.001,
    // })
    // const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
        restSpeed: 0.001,
    })
    // return (
    //   <>
    //     <motion.div className="progress-bar" style={{ scaleX }} />
    //     <h1>
    //       <code>useScroll</code> with spring smoothing
    //     </h1>
    //     <LoremIpsum />
    //   </>
    // );
    // useEffect(() => yRange.on("change", (v) => setIsComplete(v >= 1)), [yRange])
    ;
</script>

<div {@attach asRef(containerRef)} style={css({
    overflow: "scroll",
    height: "50vh",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
})}>
    <motion.div style={{
    left: 0,
    position: "fixed",
    width: "100%",
    height: 10,
    background: "white",
    scaleX,
    transformOrigin: "0% 0%",
}} />
    <ContentPlaceholder />
    <svg class="progress-icon" viewBox="0 0 60 60">
        <motion.path fill="none" strokeWidth="5" stroke="white" strokeDasharray="0px 10000px" d="M 0, 20 a 20, 20 0 1,0 40,0 a 20, 20 0 1,0 -40,0" style={{
    // pathLength,
    rotate: 90,
    translateX: 5,
    translateY: 5,
    scaleX: -1, // Reverse direction of line animation
}} />
        <motion.path fill="none" strokeWidth="5" stroke="white" d="M14,26 L 22,33 L 35,16" initial={false} strokeDasharray="0px 10000px" animate={{ pathLength: isComplete ? 1 : 0 }} />
    </svg>
</div>
