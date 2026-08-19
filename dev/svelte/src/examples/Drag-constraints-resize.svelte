<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 200,
        height: 200,
        borderRadius: 20,
    };
    let backgroundColor = $state("darkgray")
    function setBackgroundColor(v) {
        backgroundColor = typeof v === "function" ? v(backgroundColor) : v
    }
    $effect(() => {
        const listener = () => {
            // The re-render will have updateBlockedByResize as true and cause clearMeasurements() to be called.
            setBackgroundColor("pink");
        };
        window.addEventListener("resize", listener);
        return () => window.removeEventListener("resize", listener);
    })
</script>

<motion.div drag="x" dragConstraints={{ right: 0, left: 0 }} style={{ ...styleA, backgroundColor }} />
