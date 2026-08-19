<script lang="ts">
    import { Reorder, useMotionValue, animate } from "motion-s"

    import { inactiveShadow } from "./shared"

    import ReorderIcon from "./ReorderIcon.svelte"

    let { item, axis } = $props()

    const y = useMotionValue(0);
    const boxShadow = useMotionValue(inactiveShadow);
</script>

<Reorder.Item value={item} id={item} style={{ boxShadow, y }} transition={{ duration: 0.1 }}>
    <span>{item}</span>
    <ReorderIcon />
</Reorder.Item>
