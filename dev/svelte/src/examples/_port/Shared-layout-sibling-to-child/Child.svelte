<script lang="ts">
    import { motion, useCycle } from "motion-s"
</script>

<motion.div animate layoutId="big" style={{
    overflow: "visible",
    position: "absolute",
    top: "137px",
    left: "26px",
    width: "120px",
    height: "120px",
    backgroundColor: "rgba(136, 85, 255, 0.3)",
    borderRadius: "20px",
}}>
    <motion.div animate layoutId="small" style={{
    width: "60px",
    height: "60px",
    overflow: "visible",
    borderRadius: "10px",
    position: "absolute",
    backgroundColor: "#85f",
    top: "30px",
    left: "30px",
}} />
</motion.div>
