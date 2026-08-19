<script lang="ts">
    import { motion } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    import { container, child } from "./_port/Drag-constraints-ref/shared"

    import SiblingLayoutAnimation from "./_port/Drag-constraints-ref/SiblingLayoutAnimation.svelte"

    const ref = { current: null }
    let count = $state(0)
    function setCount(v) {
        count = typeof v === "function" ? v(count) : v
    }
</script>

<div {@attach asRef(ref)} style={css(container)}>
    <motion.div drag dragConstraints={ref} whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.1 }} style={child} onclick={() => setCount(count + 1)} id="draggable" />
</div>
<SiblingLayoutAnimation />
