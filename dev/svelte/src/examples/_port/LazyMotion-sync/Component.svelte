<script lang="ts">
    import { m, LazyMotion, domAnimation } from "motion-s"

    import { style } from "./shared"
</script>

<m.div animate={{
    width: [null, 50, 200, 100],
}} transition={{
    duration: 2,
    easings: ["circOut", "circOut", "circOut"],
    times: [0, 0.1, 0.9, 1],
}} {style} />
