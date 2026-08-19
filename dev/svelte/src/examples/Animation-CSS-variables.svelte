<script lang="ts">
    import { motion } from "motion-s"

    import { asRef } from "$lib/react-port"

    /**
     * An example of Motion's CSS variable support, including fallback support
     */
    const style = {
        width: 100,
        height: 100,
        background: "var(--from)",
        x: "var(--x)",
    };
    const transition = {
        type: "tween",
        ease: "anticipate",
        duration: 1,
    };
    const ref = { current: null }
    $effect(() => {
        function changeToVar() {
            ref.current.style.setProperty("--to", "cyan");
        }
        const timer = setTimeout(changeToVar, 2000);
        return () => clearTimeout(timer);
    })
</script>

<div {@attach asRef(ref)}>
    <motion.div initial={{
    background: `var(--token-31a8b72b-4f05-4fb3-b778-63a7fb0d9454, hsl(224, 78%, 54%)) /* {"name":"Midnight Blue"} */`,
}} animate={{
    background: `var(--token-666a5765-0e05-4d0e-b396-a6c555d9cdb3, hsl(125, 74%, 43%)) /* {"name":"Goblin Green"} */`,
    "--x": "100px",
}} {transition} onUpdate={(v) => console.log(v)} {style} />
</div>
