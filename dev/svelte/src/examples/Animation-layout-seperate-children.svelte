<script lang="ts">
    import { motion } from "motion-s"

    const ball = {
        position: "relative",
        top: 10,
        left: 10,
        width: 50,
        height: 50,
        backgroundColor: "red",
        borderRadius: 25,
    };
    const open = {
        top: 0,
        right: 0,
        bottom: 0,
        width: 200,
    };
    const closed = {
        bottom: 20,
        left: 20,
        width: 120,
        height: 40,
    };
    let isOpen = $state(false)
    function setIsOpen(v) {
        isOpen = typeof v === "function" ? v(isOpen) : v
    }
    const style = $derived(isOpen ? open : closed)
</script>

<motion.div style={{
    position: "absolute",
    backgroundColor: "white",
    ...style,
}} transition={{
    x: {
        duration: 0.65,
        ease: isOpen ? [0.4, 0, 0.1, 1] : [0.4, 0, 0.1, 1],
    },
    y: {
        delay: isOpen ? 0.1 : 0,
        duration: isOpen ? 0.55 : 0.25,
        ease: isOpen ? "easeInOut" : [0.4, 0, 0.1, 1],
    },
}} layout onclick={() => setIsOpen(!isOpen)}><motion.div layout style={ball} transition={{ duration: 0.5 }} /></motion.div>
