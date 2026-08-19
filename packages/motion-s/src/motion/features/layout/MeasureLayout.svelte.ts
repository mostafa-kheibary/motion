import {
    frame,
    microtask,
    globalProjectionState,
    type VisualElement,
    type IProjectionNode,
} from "motion-dom"
import { getLayoutGroupContext } from "../../../context/LayoutGroupContext"
import { getSwitchLayoutGroupContext } from "../../../context/SwitchLayoutGroupContext"
import type { PresenceChildState } from "../../../components/AnimatePresence/presence-child"
import type { MotionProps } from "../../types"
import { isRefObject } from "../../../utils/is-ref-object"
import { snapshotProjectionTree } from "./snapshot-tree"

let hasTakenAnySnapshot = false
let measureId = 0

export interface MeasureLayoutControls {
    exit: () => void
    enter: () => void
    willRemove: () => void
    didUpdate: () => void
}

export function bindMeasureLayout(
    visualElement: VisualElement,
    presence: PresenceChildState | null
): MeasureLayoutControls | null {
    const layoutGroup = getLayoutGroupContext()
    const switchLayoutGroup = getSwitchLayoutGroupContext()
    let mounted = false
    let prevLayoutDependency: any = undefined

    const { projection } = visualElement
    if (!projection) return null

    const id = "measure-layout-" + measureId++
    const safeToRemove = () => presence?.onExitComplete(id)
    let isRemoving = false

    $effect(() => presence?.register(id))

    $effect(() => {
        const props = visualElement.getProps() as MotionProps
        const { layoutId } = props
        if (layoutGroup.group) layoutGroup.group.add(projection)
        if (switchLayoutGroup.register && layoutId) {
            switchLayoutGroup.register(projection)
        }
        if (hasTakenAnySnapshot) {
            projection.root!.didUpdate()
        }
        projection.addEventListener("animationComplete", () => {
            safeToRemove()
        })
        projection.setOptions({
            ...projection.options,
            layoutDependency: props.layoutDependency,
            onExitComplete: () => safeToRemove(),
        })
        globalProjectionState.hasEverUpdated = true
        mounted = true

        return () => {
            hasTakenAnySnapshot = true
            /**
             * Svelte detaches the element before running teardown, so the
             * surrounding layout has already changed but hasn't been painted.
             * Updating here rather than waiting for the post-render check means
             * siblings animate from their old box instead of flashing into
             * their new one for a frame.
             */
            if (isRemoving) projection.root!.didUpdate()
            projection.scheduleCheckAfterUnmount()
            if (layoutGroup.group) layoutGroup.group.remove(projection)
            if (switchLayoutGroup.deregister) {
                switchLayoutGroup.deregister(projection)
            }
        }
    })

    $effect.pre(() => {
        const props = visualElement.getProps() as MotionProps
        if (!mounted) {
            if (props.layoutId || props.layout) {
                projection.root?.startUpdate()
            }
            return
        }
        snapshotProjectionTree(projection)
        const { layoutDependency, drag } = props
        if (prevLayoutDependency !== layoutDependency) {
            projection.setOptions({
                ...projection.options,
                layoutDependency,
            })
        }
        hasTakenAnySnapshot = true
        if (
            drag ||
            prevLayoutDependency !== layoutDependency ||
            layoutDependency === undefined
        ) {
            projection.willUpdate()
        } else {
            safeToRemove()
        }
        prevLayoutDependency = layoutDependency
    })

    $effect(() => {
        if (!mounted) return
        visualElement.getProps()
        const props = visualElement.getProps() as MotionProps
        projection.options.layoutAnchor = props.layoutAnchor
        projection.root!.didUpdate()
        microtask.postRender(() => {
            if (!projection.currentAnimation && projection.isLead()) {
                safeToRemove()
            }
        })
    })

    return {
        /**
         * Mirrors React's MeasureLayout when `isPresent` flips to false. Svelte
         * effects are inert while a subtree animates out, so `AnimatePresence`
         * drives this directly instead.
         */
        exit() {
            projection.isPresent = false
            snapshotProjectionTree(projection)
            projection.willUpdate()

            if (!projection.relegate()) {
                frame.postRender(() => {
                    const stack = projection.getStack()
                    if (!stack || !stack.members.length) {
                        safeToRemove()
                    }
                })
            }
        },

        enter() {
            projection.isPresent = true
            snapshotProjectionTree(projection)
            projection.willUpdate()
            projection.promote()
        },

        /**
         * Called the frame before Svelte takes the element out of the DOM.
         * React snapshots here because every component re-renders when a
         * presence child is finally removed; without it the surrounding layout
         * has nothing to animate from and simply jumps to its new size.
         * `scheduleCheckAfterUnmount` runs the matching `didUpdate` once the
         * element has actually gone.
         */
        willRemove() {
            isRemoving = true
            snapshotProjectionTree(projection)
            projection.willUpdate()
        },

        didUpdate() {
            projection.root!.didUpdate()
        },
    }
}

export function createProjectionNode(
    visualElement: VisualElement<any>,
    props: MotionProps,
    ProjectionNodeConstructor: any,
    initialPromotionConfig?: any
) {
    const {
        layoutId,
        layout,
        drag,
        dragConstraints,
        layoutScroll,
        layoutRoot,
        layoutAnchor,
        layoutCrossfade,
    } = props

    visualElement.projection = new ProjectionNodeConstructor(
        visualElement.latestValues,
        props["data-framer-portal-id" as keyof MotionProps]
            ? undefined
            : getClosestProjectingNode(visualElement.parent)
    ) as IProjectionNode

    visualElement.projection.setOptions({
        layoutId,
        layout,
        alwaysMeasureLayout:
            Boolean(drag) || (dragConstraints && isRefObject(dragConstraints)),
        visualElement,
        animationType: typeof layout === "string" ? layout : "both",
        initialPromotionConfig,
        crossfade: layoutCrossfade,
        layoutScroll,
        layoutRoot,
        layoutAnchor,
    })
}

function getClosestProjectingNode(
    visualElement?: VisualElement<unknown, unknown, { allowProjection?: boolean }>
): IProjectionNode | undefined {
    if (!visualElement) return undefined

    return visualElement.options.allowProjection !== false
        ? visualElement.projection
        : getClosestProjectingNode(visualElement.parent)
}
