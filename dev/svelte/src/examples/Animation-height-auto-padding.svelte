<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { css } from "$lib/react-port"

    const styles = `body {
      background: white!important;
      background-repeat: no-repeat;
      padding: 0;
      margin: 0;
      display: flex;
      justify-content: flex-start;
      align-items: flex-start;
    }
    .example-container {
      width: 320px;
      padding: 20px;
    }
    }`;
    let isExpanded = $state(false)
    function setExpanded(v) {
        isExpanded = typeof v === "function" ? v(isExpanded) : v
    }
</script>

<svelte:head>
        {@html "<style>" + (styles) + "</style>"}
    </svelte:head>
<div class="example-container">
    <AnimatePresence>
        {#if isExpanded}
            <motion.div animate={{
    height: "auto",
    opacity: 1,
    paddingTop: 30,
    paddingBottom: 30,
}} exit={{
    height: 0,
    opacity: 0,
    paddingTop: 0,
    paddingBottom: 0,
}} initial={{
    height: 0,
    opacity: 0,
    paddingTop: 0,
    paddingBottom: 0,
}} style={{ background: "white", width: 200 }}>Test</motion.div>
        {/if}
    </AnimatePresence>
    <button style={css({})} onclick={() => setExpanded(!isExpanded)}>Toggle</button>
    </div>
