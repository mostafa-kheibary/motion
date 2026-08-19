<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { css } from "$lib/react-port"

    const [isOn, toggleOn] = useCycle(false, true);
</script>

<div style={css({ color: "white" })} onclick={() => toggleOn()}>
    <motion.p layout style={{
    fontSize: isOn ? 100 : 24,
    fontWeight: "bold",
    fontFamily: "Helvetica",
}}>TEXT</motion.p>
</div>
