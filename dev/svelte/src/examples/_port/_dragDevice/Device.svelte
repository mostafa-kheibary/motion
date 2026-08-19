<script lang="ts">
    import { motion, MotionConfig } from "motion-s"

    import { css } from "$lib/react-port"

    import { device, invertScale } from "./shared"

    let { children } = $props()
</script>

<MotionConfig transformPagePoint={invertScale(0.5)}><div style={css(device)}>{@render children?.()}</div></MotionConfig>
