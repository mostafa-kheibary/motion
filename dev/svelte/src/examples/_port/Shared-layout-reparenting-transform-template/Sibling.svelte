<script lang="ts">
    import { motion, useCycle } from "motion-s"
</script>

<motion.div layoutId="big" transformTemplate={(_, gen) => `translateX(-50%) translateY(-50%) ${gen}`} style={{
    width: "148px",
    height: "148px",
    overflow: "visible",
    borderRadius: "20px",
    position: "absolute",
    top: "137px",
    left: "26px",
    backgroundColor: "rgba(136, 85, 255, 0.3)",
}} />
<motion.div layoutId="small" style={{
    width: "50px",
    height: "50px",
    overflow: "visible",
    borderRadius: "10px",
    position: "absolute",
    backgroundColor: "#85f",
    top: "64px",
    left: "124px",
}} />
