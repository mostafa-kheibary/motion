<script lang="ts">
    import { motion } from "motion-s"

    import { asRef } from "$lib/react-port"

    const vanillaRef = { current: null }
    const motionRef = { current: null }
    $effect.pre(() => {
        console.log("useLayoutEffect =======");
        console.log("vanilla ref", vanillaRef.current);
        console.log("motion ref", motionRef.current);
    })
    $effect(() => {
        console.log("useEffect =======");
        console.log("vanilla ref", vanillaRef.current);
        console.log("motion ref", motionRef.current);
    })
</script>

<div {@attach asRef(vanillaRef)} />
<motion.div ref={motionRef} />
