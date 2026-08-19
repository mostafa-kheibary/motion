import {
    AnyResolvedKeyframe,
    MotionValue,
    ResolvedValues,
    type VisualElement,
    type VisualElementEventCallbacks,
    type LayoutLifecycles,
    type UseRenderState,
} from "motion-dom"
import type { ReducedMotionConfig } from "../context/MotionConfigContext"
import type { PresenceContextProps } from "../context/PresenceContext"
import type { MotionProps } from "../motion/types"
import type { VisualState } from "../motion/utils/use-visual-state"
import type { DOMMotionComponents } from "./dom/types"

export type { VisualElementEventCallbacks, LayoutLifecycles, UseRenderState }

export type ScrapeMotionValuesFromProps = (
    props: MotionProps,
    prevProps: MotionProps,
    visualElement?: VisualElement
) => {
    [key: string]: MotionValue | AnyResolvedKeyframe
}

export interface VisualElementOptions<Instance, RenderState = any> {
    visualState: VisualState<Instance, RenderState>
    parent?: VisualElement<unknown>
    variantParent?: VisualElement<unknown>
    presenceContext: PresenceContextProps | null
    props: MotionProps
    blockInitialAnimation?: boolean
    reducedMotionConfig?: ReducedMotionConfig
    skipAnimations?: boolean
    isSVG?: boolean
}

export type { ResolvedValues }

export type CreateVisualElement<
    _Props = {},
    TagName extends keyof DOMMotionComponents | string = "div"
> = (
    Component: TagName | string | any,
    options: VisualElementOptions<HTMLElement | SVGElement>
) => VisualElement<HTMLElement | SVGElement>
