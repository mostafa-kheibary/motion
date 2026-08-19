<script lang="ts">
    import { motion, MotionConfig, transformViewBoxPoint } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    const svgRef = { current: null }
</script>

<MotionConfig transformPagePoint={transformViewBoxPoint(svgRef)}>
    <svg {@attach asRef(svgRef)} viewBox="0 0 100 100" style={css({
    width: 500,
    height: 500,
    border: "2px solid white",
    borderRadius: 20,
})}>
        <motion.circle cx={50} cy={50} r={10} fill="white" drag dragConstraints={{
    left: -40,
    right: 40,
    top: -40,
    bottom: 40,
}} dragElastic={0.1} />
    </svg>
</MotionConfig>
