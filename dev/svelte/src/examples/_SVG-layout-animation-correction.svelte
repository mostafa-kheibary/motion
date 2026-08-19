<script lang="ts">
    import { motion, useCycle } from "motion-s"

    const transition = {
        type: "spring",
        stiffness: 20,
        damping: 15,
    };
    const [isOpen, toggleOpen] = useCycle(true, false);
</script>

<motion.svg layout viewBox="0 0 500 500" style={{
    width: isOpen ? 250 : 500,
    height: 500,
    border: "2px solid white",
    borderRadius: 20,
    background: "rgba(0,0,0,0.3)",
}}>
    <motion.rect layout x={0} y={0} width={200} height={500} rx="15" fill="white"></motion.rect>
    <motion.circle layout cx={isOpen ? 100 : 400} cy={isOpen ? 100 : 400} r={50} fill={"red"} {transition} onclick={() => toggleOpen()} />
</motion.svg>
