<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { css } from "$lib/react-port"

    const label = {
        color: "white",
        position: "absolute",
        top: 30,
        left: 50,
        lineHeight: "50px",
        fontSize: 36,
        fontFamily: "GT Walsheim",
    };
    const container = {
        background: "#363636",
        position: "absolute",
        padding: 20,
        cursor: "pointer",
        WebkitTapHighlightColor: "transparent",
    };
    const containerOpen = {
        ...container,
        top: 0,
        right: 0,
        bottom: 0,
        width: 250,
    };
    const containerClosed = {
        ...container,
        bottom: 50,
        left: "calc(50% - 150px)",
        width: 300,
    };
    const avatar = {
        borderRadius: "50%",
        background: "#22cc88",
        width: 60,
        height: 60,
    };
    const avatarOpen = {
        ...avatar,
        width: 180,
        height: 180,
        position: "relative",
        left: 30,
        top: 30,
    };
    const avatarClosed = {
        ...avatar,
    };
    const overlay = {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "#191919",
    };
    const [isOpen, toggleIsOpen] = useCycle(false, true);
</script>

<div style={css(overlay)}>
    <h1 style={css(label)}>After</h1>
    <motion.div id="parent" layout initial={false} animate={{ borderRadius: isOpen ? 0 : 20 }} style={isOpen ? containerOpen : containerClosed} onclick={toggleIsOpen} transition={{
    default: { duration: 0.5, type: "spring", bounce: 0 },
    borderRadius: { duration: 0.4, ease: "linear" },
}}>
        <motion.div id="child" layout style={isOpen ? avatarOpen : avatarClosed} transition={{
    delay: 0.5,
    duration: 0.7,
    type: "spring",
    bounce: 0.3,
}} />
    </motion.div>
</div>
