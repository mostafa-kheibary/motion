<script lang="ts">
    import { motion, useMotionValue, useTransform } from "motion-s"

    const r = useMotionValue(40);
    const fill = useTransform(r, [40, 100], ["#00f", "#f00"]);
</script>

<svg width="250" height="250" viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg">
    <motion.circle cx={125} cy={125} {r} {fill} animate={{ r: 100, x: 100 }} transition={{ duration: 3 }} />
</svg>
