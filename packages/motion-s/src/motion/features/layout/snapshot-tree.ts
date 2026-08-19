import type { IProjectionNode } from "motion-dom"

/**
 * React takes a layout snapshot of every projecting component on each render,
 * because every one of them re-renders. Svelte only re-runs the effects of
 * components whose own state changed, so a component that shares a `layoutId`
 * with — or sits alongside — the element that's actually changing would never
 * measure itself, and would be skipped when the projection tree is applied.
 *
 * Call this immediately before the DOM changes to bring the rest of the tree
 * in line with what React would have snapshotted.
 */
export function snapshotProjectionTree(projection: IProjectionNode) {
    projection.root?.nodes?.forEach((child) => {
        const node = child as IProjectionNode
        if (node === projection || !node.instance) return

        const { layout, layoutId, alwaysMeasureLayout } = node.options
        if (layout || layoutId || alwaysMeasureLayout) node.willUpdate()
    })
}
