<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    const textA = `
    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
    `;
    const textB = `
    It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
    `;
    const transition = {
        duration: 3,
    };
    let c = $state(1)
    function setC(v) {
        c = typeof v === "function" ? v(c) : v
    }
</script>

<div id="parent" onclick={() => setC((i) => -1 * i)} style={css({
    backgroundColor: "#fff",
    padding: 40,
    overflow: "hidden",
    maxWidth: 500,
    position: "absolute",
    top: c * 10 + 100,
    left: c * 10 + 100,
})}>
    <motion.div layout="size" id="child" {transition} style={{ backgroundColor: "#ccc" }}>{c === 1 ? textA : textB}</motion.div>
</div>
