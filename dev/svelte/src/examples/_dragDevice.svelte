<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { styleA } from "./_port/_dragDevice/shared"

    import Device from "./_port/_dragDevice/Device.svelte"
</script>

<Device><motion.div drag style={styleA} /></Device>
