<script lang="ts">
    import { motion, useCycle } from "motion-s"

    /**
     * An example of animating the boxShadow property.
     */
    const style = {
        width: 100,
        height: 100,
        background: "white",
        opacity: 1,
        boxShadow: "5px 5px 50px #000",
    };
    const [elevation, cycle] = useCycle({ boxShadow: "5px 5px 50px #fff" }, { boxShadow: "5px 5px 5px #000" });
</script>

<motion.div animate={elevation} transition={{ duration: 2 }} onTap={() => cycle()} {style} />
