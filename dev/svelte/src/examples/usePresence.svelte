<script lang="ts">
    import { usePresence, AnimatePresence } from "motion-s"

    import Component from "./_port/usePresence/Component.svelte"

    let isVisible = $state(true)
    function setVisible(v) {
        isVisible = typeof v === "function" ? v(isVisible) : v
    }
    $effect(() => {
        setTimeout(() => {
            setVisible(!isVisible);
        }, 2000);
    })
</script>

<AnimatePresence initial={false} onExitComplete={() => console.log("rest")}>
    {#if isVisible}
        <Component />
    {/if}
</AnimatePresence>
