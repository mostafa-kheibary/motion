<script lang="ts">
    import { motion, useInstantTransition } from "motion-s"

    const style = {
        width: 100,
        height: 100,
        background: "white",
    };
    let x = $state(0)
    function setX(v) {
        x = typeof v === "function" ? v(x) : v
    }
    const startInstantTransition = useInstantTransition();
    let _once0 = false
    $effect(() => {
        if (_once0) return
        _once0 = true
        (() => {
        startInstantTransition(() => setX(100));
    })()
    })
</script>

<motion.div initial={false} {style} animate={{ x }} />
