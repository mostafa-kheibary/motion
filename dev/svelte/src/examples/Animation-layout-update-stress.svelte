<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import LayoutChildren from "./_port/Animation-layout-update-stress/layoutChildren.svelte"

    const [isOpen, toggleIsOpen] = useCycle(true, false);
</script>

<motion.div layout onclick={() => toggleIsOpen()} style={{
    width: "500px",
    height: "500px",
    background: "white",
    display: "flex",
    alignItems: isOpen ? "flex-end" : "stretch",
    justifyContent: "stretch",
}}><LayoutChildren currentDepth={0} /></motion.div>
