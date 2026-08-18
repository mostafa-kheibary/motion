<script lang="ts">
    import type { Snippet } from "svelte"
    import { getLayoutGroupContext } from "../../context/LayoutGroupContext"
    import { setPresenceContext } from "../../context/PresenceContext"
    import type { AnimatePresenceProps } from "./types"
    import {
        setAnimatePresenceState,
        type AnimatePresenceState,
        type PresenceChildState,
    } from "./presence-child"
    // #region agent log
    import { debugLog } from "../../debug-log"
    // #endregion

    let {
        children,
        custom,
        initial = true,
        onExitComplete,
        presenceAffectsLayout = true,
        mode = "sync",
        propagate = false,
        anchorX = "left",
        anchorY = "top",
        root,
    }: AnimatePresenceProps & { children?: Snippet } = $props()

    const { forceRender } = getLayoutGroupContext()

    let isInitialRender = true
    const exiting = new Set<PresenceChildState>()
    const waiting = new Set<() => void>()

    const state: AnimatePresenceState = {
        get custom() {
            return custom
        },
        get mode() {
            return mode
        },
        get anchorX() {
            return anchorX
        },
        get anchorY() {
            return anchorY
        },
        get root() {
            return root
        },
        get presenceAffectsLayout() {
            return presenceAffectsLayout
        },
        get blockInitialAnimation() {
            return isInitialRender && initial === false
        },
        get isWaiting() {
            return mode === "wait" && exiting.size > 0
        },
        startExit(child) {
            exiting.add(child)
            // #region agent log
            debugLog("presence.startExit", { id: child.id, size: exiting.size })
            // #endregion
        },
        endExit(child) {
            // #region agent log
            debugLog("presence.endExit", { id: child.id, size: exiting.size })
            // #endregion
            if (!exiting.delete(child) || exiting.size) return

            forceRender?.()
            onExitComplete?.()

            const callbacks = Array.from(waiting)
            waiting.clear()
            callbacks.forEach((callback) => callback())
        },
        waitForExits(callback) {
            waiting.add(callback)
            return () => waiting.delete(callback)
        },
    }

    setAnimatePresenceState(state)

    /**
     * Unless we're propagating a parent exit animation, children shouldn't
     * inherit the presence of a motion component rendered outside this boundary.
     */
    if (!propagate) setPresenceContext(null)

    $effect(() => {
        isInitialRender = false
    })
</script>

{@render children?.()}
