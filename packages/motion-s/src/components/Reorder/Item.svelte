<script lang="ts">
    import type { Snippet } from "svelte"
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
    import type { MotionProps, MotionStyle } from "../../motion/types"

    let {
        children,
        style = {},
        value,
        as = "li",
        onDrag,
        onDragEnd,
        layout = true,
        ...rest
    }: MotionProps & {
        children?: Snippet
        style?: MotionStyle
        value: any
        as?: string
        onDrag?: (event: PointerEvent, info: any) => void
        onDragEnd?: (event: PointerEvent, info: any) => void
        layout?: MotionProps["layout"]
    } = $props()

    const context = getReorderContext()
    invariant(Boolean(context), "Reorder.Item must be a child of Reorder.Group")

    const { axis, registerItem, updateOrder, groupRef } = context!
    const point = {
        x: isMotionValue((style as any).x)
            ? (style as any).x
            : useMotionValue(0),
        y: isMotionValue((style as any).y)
            ? (style as any).y
            : useMotionValue(0),
    }
    const zIndex = useTransform([point.x, point.y], ([latestX, latestY]) =>
        latestX || latestY ? 1 : "unset"
    )

    function handleDrag(event: PointerEvent, info: any) {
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

    function handleDragEnd(event: PointerEvent, info: any) {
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
    style={{
        ...(typeof style === "object" && style ? style : {}),
        x: point.x,
        y: point.y,
        zIndex,
    }}
    onDrag={handleDrag}
    onDragEnd={handleDragEnd}
    onLayoutMeasure={(box) => registerItem(value, box)}
>
    {@render children?.()}
</Motion>
