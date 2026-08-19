<script lang="ts">
    import { motion } from "motion-s"

    let isHover = $state(false)
    function setIsHover(v) {
        isHover = typeof v === "function" ? v(isHover) : v
    }
    let isPressed = $state(false)
    function setIsPressed(v) {
        isPressed = typeof v === "function" ? v(isPressed) : v
    }
    let variant = $state("a")
    function setVariant(v) {
        variant = typeof v === "function" ? v(variant) : v
    }
    const variants = $derived([variant])
    if (isHover)
        variants.push(variant + "-hover");
    //! Uncommenting the next line makes it work.
    // if (isPressed) variants.push(variant + "-pressed")
    console.log(variants);
</script>

<motion.div animate={variants} onHoverStart={() => setIsHover(true)} onHoverEnd={() => setIsHover(false)} onTapCancel={() => setIsPressed(false)}>
    <motion.div onTap={() => setVariant("b")} style={{
    width: 300,
    height: 300,
    backgroundColor: "rgba(255,255,0)",
}} variants={{
    b: {
        backgroundColor: "rgba(0,255,255)",
    },
}}>
        <motion.div id="inner" style={{
    width: 100,
    height: 100,
    backgroundColor: "rgba(255,255,0)",
}} variants={{
    // This state lingers too long.
    "a-hover": {
        backgroundColor: "rgba(150,150,0)",
    },
    b: {
        backgroundColor: "rgba(0,255,255)",
    },
    "b-hover": {
        backgroundColor: "rgb(0, 150,150)",
    },
}} />
    </motion.div>
</motion.div>
