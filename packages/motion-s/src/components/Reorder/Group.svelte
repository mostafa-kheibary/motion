<script lang="ts">
    import { tick, type Snippet } from "svelte"
    import { visualElementStore, type IProjectionNode } from "motion-dom"
    import { invariant } from "motion-utils"
    import type { Box } from "motion-utils"
    import {
        setReorderContext,
        type ItemData,
    } from "../../context/ReorderContext"
    import { checkReorder } from "./utils/check-reorder"
    import { snapshotProjectionTree } from "../../motion/features/layout/snapshot-tree"
    import Motion from "../../motion/Motion.svelte"
    import type { MotionProps } from "../../motion/types"

    let {
        children,
        as = "ul",
        axis = "y",
        onReorder,
        values,
        ...rest
    }: MotionProps & {
        children?: Snippet
        as?: string
        axis?: "x" | "y"
        onReorder: (values: any[]) => void
        values: any[]
    } = $props()

    invariant(Boolean(values), "Reorder.Group must be provided a values prop")

    const componentRef = {
        current: null as HTMLElement | SVGElement | null,
    }
    const order: ItemData<any>[] = []
    let isReordering = false

    function registerItem(value: any, layout: Box) {
        const idx = order.findIndex((entry) => value === entry.value)
        if (idx !== -1) {
            order[idx].layout = layout[axis]
        } else {
            order.push({ value, layout: layout[axis] })
        }
        order.sort((a, b) => a.layout.min - b.layout.min)
    }

    function updateOrder(item: any, offset: number, velocity: number) {
        if (isReordering) return
        const newOrder = checkReorder(order, item, offset, velocity)
        if (order !== newOrder) {
            isReordering = true

            /**
             * Reordering only moves existing DOM nodes, so nothing else marks
             * the items as dirty. Snapshot them here, while they're still in
             * their old positions, and update once Svelte has moved them.
             */
            const projection = visualElementStore.get(
                componentRef.current as any
            )?.projection as IProjectionNode | undefined
            if (projection) {
                snapshotProjectionTree(projection)
                projection.willUpdate()
            }

            onReorder(
                newOrder
                    .map((entry) => entry.value)
                    .filter((value) => values.indexOf(value) !== -1)
            )
            order.length = 0
            order.push(...newOrder)

            if (projection) tick().then(() => projection.root?.didUpdate())
        }
    }

    setReorderContext({
        axis,
        registerItem,
        updateOrder,
        groupRef: componentRef,
    })

    $effect(() => {
        values
        isReordering = false
    })
</script>

<Motion
    is={as}
    ignoreStrict
    {...rest}
    style={{
        overflowAnchor: "none",
        ...(typeof rest.style === "object" && rest.style ? rest.style : {}),
    }}
    ref={componentRef}
>
    {@render children?.()}
</Motion>
