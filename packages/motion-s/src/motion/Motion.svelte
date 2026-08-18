<script lang="ts">
    import {
        optimizedAppearDataAttribute,
        isHTMLElement,
        isMotionValue,
        type VisualElement,
    } from "motion-dom"
    import { invariant, warning } from "motion-utils"
    import { getMotionContext, setMotionContext } from "../context/MotionContext"
    import { createMotionContext } from "../context/MotionContext/create"
    import { getCurrentTreeVariants } from "../context/MotionContext/utils"
    import { getMotionConfig } from "../context/MotionConfigContext"
    import {
        getPresenceContext,
        setPresenceContext,
        snapshotPresence,
    } from "../context/PresenceContext"
    import {
        getAnimatePresenceState,
        PresenceChildState,
    } from "../components/AnimatePresence/presence-child"
    import { createExitTransition } from "./utils/exit-transition"
    // #region agent log
    import { debugLog } from "../debug-log"
    // #endregion
    import { getLayoutGroupContext } from "../context/LayoutGroupContext"
    import { getLazyContext } from "../context/LazyContext"
    import { getSwitchLayoutGroupContext } from "../context/SwitchLayoutGroupContext"
    import { filterProps } from "../render/dom/utils/filter-props"
    import { isSVGComponent } from "../render/dom/utils/is-svg-component"
    import { toSvelteAttrs } from "../render/dom/utils/to-svelte-attrs"
    import { useHTMLVisualState } from "../render/html/use-html-visual-state"
    import { useSVGVisualState } from "../render/svg/use-svg-visual-state"
    import { getHTMLProps } from "../render/html/use-props"
    import { getSVGProps } from "../render/svg/use-props"
    import { createDomVisualElement } from "../render/dom/create-visual-element"
    import { getInitializedFeatureDefinitions } from "./features/definitions"
    import {
        bindMeasureLayout,
        createProjectionNode,
    } from "./features/layout/MeasureLayout.svelte"
    import { snapshotProjectionTree } from "./features/layout/snapshot-tree"

    let {
        is = "div",
        children,
        ref,
        ...props
    } = $props()

    const config = getMotionConfig()
    const presenceRoot = getAnimatePresenceState()
    const presence = presenceRoot
        ? new PresenceChildState(
              presenceRoot,
              getPresenceContext() as PresenceChildState | null,
              { onExit: startExitAnimation, onEnter: cancelExitAnimation }
          )
        : null
    if (presence) setPresenceContext(presence)
    const lazy = getLazyContext()
    const layoutGroup = getLayoutGroupContext()
    const switchLayoutGroup = getSwitchLayoutGroupContext()

    const layoutId = $derived(
        layoutGroup.id && props.layoutId !== undefined
            ? layoutGroup.id + "-" + props.layoutId
            : props.layoutId
    )

    const merged = $derived({
        ...config,
        ...props,
        layoutId,
    })

    const isSVG = $derived(
        typeof is === "string" ? isSVGComponent(is) : false
    )

    const visualState = isSVG
        ? useSVGVisualState(merged, config.isStatic)
        : useHTMLVisualState(merged, config.isStatic)

    const parentContext = getMotionContext()
    const context = createMotionContext(merged)

    if (
        process.env.NODE_ENV !== "production" &&
        lazy.strict
    ) {
        const strictMessage =
            "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead."
        merged.ignoreStrict
            ? warning(false, strictMessage, "lazy-strict-mode")
            : invariant(false, strictMessage, "lazy-strict-mode")
    }

    let visualElement = $state.raw(undefined)
    const createVE = createDomVisualElement || lazy.renderer

    if (!config.isStatic && typeof window !== "undefined" && createVE) {
        visualElement = createVE(is, {
            visualState,
            parent: parentContext.visualElement,
            props: merged,
            presenceContext: snapshotPresence(presence),
            blockInitialAnimation: presenceRoot
                ? presenceRoot.blockInitialAnimation
                : false,
            reducedMotionConfig: config.reducedMotion,
            skipAnimations: config.skipAnimations,
            isSVG,
        })

        const featureDefinitions = getInitializedFeatureDefinitions()
        const ProjectionNode =
            featureDefinitions.drag?.ProjectionNode ||
            featureDefinitions.layout?.ProjectionNode

        if (
            visualElement &&
            !visualElement.projection &&
            ProjectionNode &&
            (visualElement.type === "html" || visualElement.type === "svg")
        ) {
            createProjectionNode(
                visualElement,
                merged,
                ProjectionNode,
                switchLayoutGroup
            )

            /**
             * Snapshot the rest of the tree while this element is still absent
             * from the DOM, so siblings and shared-layout partners animate from
             * their pre-insertion layout.
             */
            if (merged.layout || merged.layoutId) {
                snapshotProjectionTree(visualElement.projection)
            }
        }
    }

    context.visualElement = visualElement
    setMotionContext(context)

    const needsMeasure =
        visualElement &&
        (merged.layout ||
            merged.layoutId ||
            merged.drag ||
            merged.dragConstraints)

    const measureLayout =
        needsMeasure && visualElement
            ? bindMeasureLayout(visualElement, presence)
            : null

    let isMounted = false
    const optimisedAppearId =
        props[optimizedAppearDataAttribute]
    let wantsHandoff = Boolean(optimisedAppearId) &&
        typeof window !== "undefined" &&
        !window.MotionHandoffIsComplete?.(optimisedAppearId) &&
        window.MotionHasOptimisedAnimation?.(optimisedAppearId)

    $effect.pre(() => {
        if (!visualElement) return
        const next = getCurrentTreeVariants(merged, parentContext)
        context.initial = next.initial
        context.animate = next.animate
        presence?.isPresent
        presence?.custom
        if (isMounted) {
            visualElement.update(merged, snapshotPresence(presence))
            if (visualElement.current) visualElement.updateFeatures()
        }
    })

    $effect.pre(() => {
        if (!visualElement) return
        isMounted = true
        window.MotionIsMounted = true
        if (visualElement.current) visualElement.updateFeatures()
        visualElement.scheduleRenderMicrotask()
        if (wantsHandoff && visualElement.animationState) {
            visualElement.animationState.animateChanges()
        }
    })

    $effect(() => {
        if (!visualElement) return
        merged
        presence?.isPresent
        if (isWaiting) return
        if (!wantsHandoff && visualElement.animationState) {
            visualElement.animationState.animateChanges()
        }
        if (wantsHandoff) {
            queueMicrotask(() => {
                window.MotionHandoffMarkAsComplete?.(optimisedAppearId)
            })
            wantsHandoff = false
        }
        visualElement.enteringChildren = undefined
    })

    /**
     * `mode="wait"` renders nothing until the outgoing element has left. Svelte
     * has already created this element by then, so hide it and hold its enter
     * animation until the exit has finished.
     */
    let isWaiting = false
    let stopWaiting = undefined

    function waitForExits(element) {
        isWaiting = true
        const prevDisplay = element.style.display
        element.style.display = "none"

        stopWaiting = presenceRoot.waitForExits(() => {
            isWaiting = false
            stopWaiting = undefined
            element.style.display = prevDisplay
            visualElement?.animationState?.animateChanges()
        })
    }

    /**
     * Svelte effects are inert while a subtree animates out, so presence changes
     * are pushed to the visual element directly rather than through `$effect`.
     */
    function updatePresence() {
        visualElement.update(
            visualElement.getProps(),
            snapshotPresence(presence)
        )
        visualElement.updateFeatures()
    }

    function startExitAnimation() {
        if (!visualElement) return
        // #region agent log
        debugLog("startExitAnimation", {
            layoutId: visualElement.getProps().layoutId,
            hasExit: !!visualElement.getProps().exit,
            hasProjection: !!visualElement.projection,
        })
        // #endregion
        if (presenceRoot?.mode === "popLayout") popExitingElement()
        measureLayout?.exit()
        updatePresence()
        measureLayout?.didUpdate()
    }

    function cancelExitAnimation() {
        if (!visualElement) return
        // #region agent log
        debugLog("cancelExitAnimation", {
            layoutId: visualElement.getProps().layoutId,
        })
        // #endregion
        removePopStyles?.()
        measureLayout?.enter()
        updatePresence()
        measureLayout?.didUpdate()
    }

    let removePopStyles = undefined

    function popExitingElement() {
        const element = visualElement?.current
        if (!isHTMLElement(element)) return

        const parent = element.offsetParent
        const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0
        const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0
        const computedStyle = getComputedStyle(element)
        const height = parseFloat(computedStyle.height)
        const width = parseFloat(computedStyle.width)
        const top = element.offsetTop
        const left = element.offsetLeft
        const x =
            computedStyle.direction === "ltr" && presenceRoot.anchorX !== "left"
                ? `right: ${parentWidth - width - left}px;`
                : `left: ${left}px;`
        const y =
            presenceRoot.anchorY === "bottom"
                ? `bottom: ${parentHeight - height - top}px;`
                : `top: ${top}px;`

        const popId = "pop-" + Math.random().toString(36).slice(2)
        element.setAttribute("data-motion-pop-id", popId)

        const style = document.createElement("style")
        if (config.nonce) style.nonce = config.nonce
        style.textContent = `
            [data-motion-pop-id="${popId}"] {
                position: absolute !important;
                width: ${width}px !important;
                height: ${height}px !important;
                ${x}
                ${y}
            }
        `
        ;(presenceRoot.root || document.head).appendChild(style)

        removePopStyles = () => {
            style.remove()
            element.removeAttribute("data-motion-pop-id")
            removePopStyles = undefined
        }
    }

    const exit = (node) =>
        presence
            ? createExitTransition(node, {
                  onExit: () => {
                      if (!visualElement) return false
                      presenceRoot.startExit(presence)
                      return presence.exit()
                  },
                  onEnter: () => {
                      presence.enter()
                      presenceRoot.endExit(presence)
                  },
                  onRemove: () => presenceRoot.endExit(presence),
              })
            : { duration: 0 }

    const attach = (element) => {
        if (presenceRoot?.isWaiting) waitForExits(element)
        visualState.onMount?.(element)
        visualElement?.mount(element)
        visualElement?.updateFeatures()
        let refCleanup
        if (typeof ref === "function") {
            refCleanup = ref(element)
        } else if (ref) {
            ref.current = element
        }
        return () => {
            if (typeof refCleanup === "function") refCleanup()
            else if (typeof ref === "function") ref(null)
            else if (ref) ref.current = null
            stopWaiting?.()
            removePopStyles?.()
            presence?.destroy()
            visualElement?.unmount()
        }
    }

    const html = $derived.by(() => {
        const filtered = filterProps(
            merged,
            typeof is === "string",
            false
        )
        const visual = isSVG
            ? getSVGProps(merged, visualState.latestValues, is)
            : getHTMLProps(merged, visualState.latestValues)
        const {
            children: _c,
            is: _is,
            ref: _r,
            isStatic: _s,
            reducedMotion: _rm,
            skipAnimations: _sa,
            transformPagePoint: _tpp,
            nonce: _n,
            ...rest
        } = { ...filtered, ...visual }
        return toSvelteAttrs(rest)
    })

    let text = $state(
        isMotionValue(children) ? children.get() : undefined
    )
    $effect(() => {
        if (isMotionValue(children)) {
            text = children.get()
            return children.on("change", (v) => {
                text = v
            })
        }
    })
</script>

<svelte:element this={is} {...html} {@attach attach} out:exit|global>
    {#if isMotionValue(children)}
        {text}
    {:else if typeof children === "function"}
        {@render children()}
    {:else}
        {children}
    {/if}
</svelte:element>
