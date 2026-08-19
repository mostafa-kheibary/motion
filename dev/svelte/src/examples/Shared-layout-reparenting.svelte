<script lang="ts">
    import { motion, useCycle } from "motion-s"

    import Child from "./_port/Shared-layout-reparenting/Child.svelte"

    import Sibling from "./_port/Shared-layout-reparenting/Sibling.svelte"

    const [isOn, toggleOn] = useCycle(false, true);
</script>

<div class="container" onclick={() => toggleOn()}>
    {#if isOn}
        <Child />
    {:else}
        <Sibling />
    {/if}
</div>
