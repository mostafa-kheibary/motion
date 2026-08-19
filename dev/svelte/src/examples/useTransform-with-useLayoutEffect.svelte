<script lang="ts">
    import { motion, useTransform, useViewportScroll } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    let elementTop = $state(0)
    function setElementTop(v) {
        elementTop = typeof v === "function" ? v(elementTop) : v
    }
    const ref = { current: null }
    const { scrollY } = useViewportScroll();
    $effect.pre(() => {
        if (!ref.current)
            return;
        setElementTop(ref.current.offsetTop);
    })
    const opacity = useTransform(scrollY, [elementTop, elementTop + 600], [1, 0]);
    $effect(() => {
        const log = () => {
            console.log(elementTop, scrollY.get(), opacity.get());
        };
        window.addEventListener("scroll", log);
        return () => window.removeEventListener("scroll", log);
    })
</script>

<div style={css({
    height: "400vh",
    backgroundColor: "lightblue",
})} />
<div {@attach asRef(ref)} style={css({
    height: "200vh",
    width: "100vw",
})}>
    <motion.div initial={{ background: "#f9cb29" }} style={{
    opacity,
}}>
        <div style={css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    width: "100%",
    height: "100vh",
    position: "relative",
})}>Hi!</div>
    </motion.div>
</div>
