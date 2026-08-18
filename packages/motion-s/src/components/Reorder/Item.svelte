<script>
    import { isMotionValue } from "motion-dom"
    import { invariant } from "motion-utils"
    import { getReorderContext } from "../../context/ReorderContext"
    import Motion from "../../motion/Motion.svelte"
    import { useMotionValue } from "../../value/use-motion-value.svelte"
    import { useTransform } from "../../value/use-transform.svelte"
    import {
        autoScrollIfNeeded,
        resetAutoScrollState,
    } from "./utils/auto-scroll"

    let {
        children,
        style = {},
        value,
        as = "li",
        onDrag,
        onDragEnd,
        layout = true,
        ...rest
    } = $props()

    const context = getReorderContext()
    invariant(Boolean(context), "Reorder.Item must be a child of Reorder.Group")

    const { axis, registerItem, updateOrder, groupRef } = context
    const point = {
        x: isMotionValue(style.x) ? style.x : useMotionValue(0),
        y: isMotionValue(style.y) ? style.y : useMotionValue(0),
    }
    const zIndex = useTransform([point.x, point.y], ([latestX, latestY]) =>
        latestX || latestY ? 1 : "unset"
    )

    function handleDrag(event, info) {
        const offset = point[axis].get()
        updateOrder(value, offset, info.velocity[axis])
        autoScrollIfNeeded(
            groupRef.current,
            info.point[axis],
            axis,
            info.velocity[axis]
        )
        onDrag?.(event, info)
    }

    function handleDragEnd(event, info) {
        resetAutoScrollState()
        onDragEnd?.(event, info)
    }
</script>

<Motion
    is={as}
    drag={axis}
    dragSnapToOrigin
    ignoreStrict
    {...rest}
    layout={layout}
    style={{ ...style, x: point.x, y: point.y, zIndex }}
    onDrag={handleDrag}
    onDragEnd={handleDragEnd}
    onLayoutMeasure={(box) => registerItem(value, box)}
>
    {@render children?.()}
</Motion>
