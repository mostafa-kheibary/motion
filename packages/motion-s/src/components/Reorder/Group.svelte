<script>
    import { invariant } from "motion-utils"
    import { setReorderContext } from "../../context/ReorderContext"
    import { checkReorder } from "./utils/check-reorder"
    import Motion from "../../motion/Motion.svelte"

    let {
        children,
        as = "ul",
        axis = "y",
        onReorder,
        values,
        ...rest
    } = $props()

    invariant(Boolean(values), "Reorder.Group must be provided a values prop")

    const componentRef = { current: null }
    const order = []
    let isReordering = false

    function registerItem(value, layout) {
        const idx = order.findIndex((entry) => value === entry.value)
        if (idx !== -1) {
            order[idx].layout = layout[axis]
        } else {
            order.push({ value, layout: layout[axis] })
        }
        order.sort((a, b) => a.layout.min - b.layout.min)
    }

    function updateOrder(item, offset, velocity) {
        if (isReordering) return
        const newOrder = checkReorder(order, item, offset, velocity)
        if (order !== newOrder) {
            isReordering = true
            onReorder(
                newOrder
                    .map((entry) => entry.value)
                    .filter((value) => values.indexOf(value) !== -1)
            )
            order.length = 0
            order.push(...newOrder)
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
    style={{ overflowAnchor: "none", ...rest.style }}
    ref={componentRef}
>
    {@render children?.()}
</Motion>
