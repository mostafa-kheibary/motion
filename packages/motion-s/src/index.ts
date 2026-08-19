export type * from "./animation/types"
export type { Box } from "motion-utils"
export type { Transition } from "motion-dom"
export { default as AnimatePresence } from "./components/AnimatePresence/AnimatePresence.svelte"
export { default as LayoutGroup } from "./components/LayoutGroup/LayoutGroup.svelte"
export { default as LazyMotion } from "./components/LazyMotion/LazyMotion.svelte"
export { default as MotionConfig } from "./components/MotionConfig/MotionConfig.svelte"
export * as Reorder from "./components/Reorder"
export * from "./dom"
export { m } from "./render/components/m/proxy"
export { motion } from "./render/components/motion/proxy"
export type { MotionComponent, MotionComponentOptions } from "./motion/create-motion-component"
export type {
    ResolvedValues,
    ScrapeMotionValuesFromProps,
} from "./render/types"

export { addPointerEvent } from "./events/add-pointer-event"
export { addPointerInfo } from "./events/event-info"
export { animations } from "./motion/features/animations"
export { makeUseVisualState } from "./motion/utils/use-visual-state"
export type { VisualState } from "./motion/utils/use-visual-state"
export { calcLength, createBox } from "motion-dom"
export { filterProps } from "./render/dom/utils/filter-props"
export type { AnimationType } from "./render/utils/types"
export { isBrowser } from "./utils/is-browser"
export { useComposedRefs } from "./utils/use-composed-ref"
export { useForceUpdate } from "./utils/use-force-update.svelte"
export { useIsomorphicLayoutEffect } from "./utils/use-isomorphic-effect.svelte"
export { useUnmountEffect } from "./utils/use-unmount-effect.svelte"

export { domAnimation } from "./render/dom/features-animation"
export { domMax } from "./render/dom/features-max"
export { domMin } from "./render/dom/features-min"

export { useMotionValueEvent } from "./utils/use-motion-value-event.svelte"
export { useElementScroll } from "./value/scroll/use-element-scroll"
export { useViewportScroll } from "./value/scroll/use-viewport-scroll"
export { useMotionTemplate } from "./value/use-motion-template.svelte"
export { useMotionValue } from "./value/use-motion-value.svelte"
export { useScroll } from "./value/use-scroll.svelte"
export type { UseScrollOptions } from "./value/use-scroll.svelte"
export { useFollowValue } from "./value/use-follow-value.svelte"
export type { FollowValueOptions } from "motion-dom"
export { useSpring } from "./value/use-spring.svelte"
export { useTime } from "./value/use-time.svelte"
export { useTransform } from "./value/use-transform.svelte"
export { useVelocity } from "./value/use-velocity.svelte"
export { useWillChange } from "./value/use-will-change"
export { WillChangeMotionValue } from "./value/use-will-change/WillChangeMotionValue"
export { resolveMotionValue } from "motion-dom"

export { useReducedMotion } from "./utils/reduced-motion/use-reduced-motion"
export { useReducedMotionConfig } from "./utils/reduced-motion/use-reduced-motion-config.svelte"

export { MotionGlobalConfig } from "motion-utils"
export { animationControls } from "./animation/hooks/animation-controls"
export { useAnimate } from "./animation/hooks/use-animate.svelte"
export { useAnimateMini } from "./animation/hooks/use-animate-style.svelte"
export {
    useAnimation,
    useAnimationControls,
} from "./animation/hooks/use-animation.svelte"
export { animateVisualElement } from "motion-dom"
export {
    useIsPresent,
    usePresence,
} from "./components/AnimatePresence/use-presence.svelte"
export { usePresenceData } from "./components/AnimatePresence/use-presence-data"
export { useDomEvent } from "./events/use-dom-event.svelte"
export {
    DragControls,
    useDragControls,
} from "./gestures/drag/use-drag-controls"
export { isMotionComponent } from "./motion/utils/is-motion-component"
export { unwrapMotionComponent } from "./motion/utils/unwrap-motion-component"
export { isValidMotionProp } from "./motion/utils/valid-prop"
export { addScaleCorrector } from "motion-dom"
export { useInstantLayoutTransition } from "./projection/use-instant-layout-transition"
export { useResetProjection } from "./projection/use-reset-projection"
export { buildTransform, visualElementStore, VisualElement } from "motion-dom"
export { useAnimationFrame } from "./utils/use-animation-frame.svelte"
export { useCycle } from "./utils/use-cycle.svelte"
export type { Cycle, CycleState } from "./utils/use-cycle.svelte"
export { useInView } from "./utils/use-in-view.svelte"
export type { UseInViewOptions } from "./utils/use-in-view.svelte"
export {
    disableInstantTransitions,
    useInstantTransition,
} from "./utils/use-instant-transition.svelte"
export { usePageInView } from "./utils/use-page-in-view.svelte"
export { transformViewBoxPoint } from "./utils/transform-viewbox-point"
export { correctParentTransform } from "./utils/transform-rotated-parent"

export { optimizedAppearDataAttribute } from "motion-dom"
export { startOptimizedAppearAnimation } from "./animation/optimized-appear/start"

export { LayoutGroupContext } from "./context/LayoutGroupContext"
export { MotionConfigContext } from "./context/MotionConfigContext"
export { MotionContext } from "./context/MotionContext"
export { PresenceContext } from "./context/PresenceContext"
export { SwitchLayoutGroupContext } from "./context/SwitchLayoutGroupContext"

export type { AnimatePresenceProps } from "./components/AnimatePresence/types"
export type { LazyProps } from "./components/LazyMotion/types"
export type { MotionConfigProps } from "./components/MotionConfig/types"
export type {
    HydratedFeatureDefinition,
    HydratedFeatureDefinitions,
    FeatureDefinition,
    FeatureDefinitions,
    FeaturePackage,
    FeaturePackages,
    FeatureBundle,
    LazyFeatureBundle,
} from "./motion/features/types"
export type {
    MotionProps,
    MotionStyle,
    MotionTransform,
    VariantLabels,
} from "./motion/types"
export { arc } from "motion-dom"
export type { ArcOptions, IProjectionNode, MotionPath } from "motion-dom"
export type { DOMMotionComponents } from "./render/dom/types"
export type { ForwardRefComponent, HTMLMotionProps } from "./render/html/types"
export type {
    SVGAttributesAsMotionValues,
    SVGMotionProps,
} from "./render/svg/types"
export type { CreateVisualElement } from "./render/types"
export type { FlatTree } from "motion-dom"
export type { ScrollMotionValues } from "./value/scroll/utils"

export { useAnimatedState as useDeprecatedAnimatedState } from "./animation/hooks/use-animated-state.svelte"
export { default as AnimateSharedLayout } from "./components/AnimateSharedLayout.svelte"
export { DeprecatedLayoutGroupContext } from "./context/DeprecatedLayoutGroupContext"
export { useInvertedScale as useDeprecatedInvertedScale } from "./value/use-inverted-scale.svelte"

export { delay, type DelayedFunction } from "motion-dom"

export { default as Motion } from "./motion/Motion.svelte"
