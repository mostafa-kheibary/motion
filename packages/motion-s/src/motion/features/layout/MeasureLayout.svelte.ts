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
// #region agent log
import { debugLog } from "../../../debug-log"
// #endregion

let hasTakenAnySnapshot = false
let measureId = 0

export interface MeasureLayoutControls {
    exit: () => void
    enter: () => void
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

        // #region agent log
        debugLog(
            "measureLayout.mount",
            {
                layoutId,
                stackMembers: projection.getStack()?.members.length ?? 0,
                isLead: projection.isLead(),
            },
            "B"
        )
        // #endregion

        return () => {
            hasTakenAnySnapshot = true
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
        // #region agent log
        if (props.layoutId) {
            frame.postRender(() => {
                const stack = projection.getStack()
                debugLog(
                    "stack.afterDidUpdate",
                    {
                        layoutId: props.layoutId,
                        members: stack?.members.map((member: any) => ({
                            isLead: member.isLead(),
                            hasProjectionDelta: !!member.projectionDelta,
                            hasLayout: !!member.layout,
                            hasTarget: !!member.target,
                            isVisible: member.isVisible,
                            resumeFrom: !!member.resumeFrom,
                            animationValues: member.animationValues
                                ? {
                                      opacity: member.animationValues.opacity,
                                      opacityExit:
                                          member.animationValues.opacityExit,
                                  }
                                : null,
                            opacity: (member.instance as HTMLElement)?.style
                                ?.opacity,
                        })),
                    },
                    "C"
                )
            })
        }
        // #endregion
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

            // #region agent log
            debugLog(
                "measureLayout.exit",
                {
                    layoutId: (visualElement.getProps() as MotionProps).layoutId,
                    stackMembers: projection.getStack()?.members.length ?? 0,
                    isLead: projection.isLead(),
                },
                "B"
            )
            // #endregion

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
