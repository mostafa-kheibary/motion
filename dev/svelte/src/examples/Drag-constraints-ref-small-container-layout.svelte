<script lang="ts">
    import { motion } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    const container = {
        width: 200,
        height: 200,
        background: "rgba(255,255,255,0.5)",
        borderRadius: 20,
    };
    const child = {
        width: "50vw",
        height: 300,
        background: "white",
        borderRadius: 20,
    };
    const ref = { current: null }
</script>

<div {@attach asRef(ref)} style={css(container)}>
    <motion.div drag dragConstraints={ref} layout whileTap={{ scale: 0.95 }} style={child} />
</div>
