<script lang="ts">
    import { motion, useCycle } from "motion-s"
</script>

<motion.div animate layoutId="big" style={{
    overflow: "visible",
    position: "absolute",
    top: "110px",
    left: "40px",
    width: "60px",
    height: "60px",
    backgroundColor: "rgba(0, 153, 255, 0.3)",
    borderRadius: "10px",
}} />
<motion.div animate layoutId="small" style={{
    width: "60px",
    height: "60px",
    overflow: "visible",
    borderRadius: "10px",
    position: "absolute",
    backgroundColor: "#0099ff",
    top: "172px",
    left: "102px",
}} />
