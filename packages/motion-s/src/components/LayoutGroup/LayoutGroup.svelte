<script lang="ts">
    import type { Snippet } from "svelte"
    import {
        getLayoutGroupContext,
        setLayoutGroupContext,
    } from "../../context/LayoutGroupContext"
    import { getDeprecatedLayoutGroupContext } from "../../context/DeprecatedLayoutGroupContext"
    import { nodeGroup } from "motion-dom"

    let {
        children,
        id,
        inherit = true,
    }: {
        children?: Snippet
        id?: string
        inherit?: boolean | "id"
    } = $props()

    const parent = getLayoutGroupContext()
    const deprecated = getDeprecatedLayoutGroupContext()
    const shouldInheritGroup = inherit === true
    const shouldInheritId = shouldInheritGroup || inherit === "id"
    const upstreamId = parent.id || deprecated

    if (shouldInheritId && upstreamId) {
        id = id ? upstreamId + "-" + id : upstreamId
    }

    let forceKey = $state(0)
    const group = shouldInheritGroup
        ? parent.group || nodeGroup()
        : nodeGroup()

    const context = $derived({
        id,
        group,
        forceRender: () => {
            forceKey++
        },
    })

    setLayoutGroupContext(context)
    forceKey
</script>

{@render children?.()}
