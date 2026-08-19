<script lang="ts">
    import type { Snippet } from "svelte"
    import LayoutGroup from "./LayoutGroup/LayoutGroup.svelte"
    let {
        children,
        ...props
    }: { children?: Snippet; id?: string; inherit?: boolean | "id" } = $props()
</script>
<LayoutGroup {...props}>{@render children?.()}</LayoutGroup>
