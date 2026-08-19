<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import { css } from "$lib/react-port"

    import Child from "./_port/Shared-layout-reparenting-transform-template/Child.svelte"

    import Sibling from "./_port/Shared-layout-reparenting-transform-template/Sibling.svelte"

    const [isOn, toggleOn] = useCycle(false, true);
</script>

<div style={css({
    width: "200px",
    height: "340px",
    overflow: "visible",
    backgroundColor: "#f3f3f3",
    borderRadius: "20px",
    position: "relative",
})} onclick={() => toggleOn()}>
    {#if isOn}
        <Child />
    {:else}
        <Sibling />
    {/if}
</div>
