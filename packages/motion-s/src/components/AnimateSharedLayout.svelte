<script>
    import LayoutGroup from "./LayoutGroup/LayoutGroup.svelte"
    let { children, ...props } = $props()
</script>
<LayoutGroup {...props}>{@render children?.()}</LayoutGroup>
