/**
 * Svelte removes DOM synchronously unless a block contains a transition, in which
 * case removal is deferred until every transition in that subtree has finished.
 * Motion's exit animations have no known duration up front (springs, dynamic
 * variants), so we hold the outro open with a very long transition and finish it
 * ourselves the frame after the exit animation resolves.
 */
const holdDuration = 1e8

export interface ExitTransitionHandlers {
    /**
     * Called synchronously as the element starts to leave. Return a promise that
     * resolves when it's safe to remove, or `false` to remove immediately.
     */
    onExit: () => Promise<void> | false

    /**
     * Called when a removal is reversed before the exit animation finished.
     */
    onEnter: () => void

    /**
     * Called immediately before the element is removed from the DOM.
     */
    onRemove: () => void
}

function findHoldAnimation(node: Element) {
    return node
        .getAnimations()
        .find(
            (animation) =>
                animation.effect?.getTiming().duration === holdDuration
        )
}

export function createExitTransition(
    node: Element,
    handlers: ExitTransitionHandlers
) {
    let isExiting = false
    let isSafeToRemove = false
    let hold: Animation | undefined

    const reset = () => {
        isExiting = false
        isSafeToRemove = false
        hold = undefined
    }

    return {
        /**
         * Read synchronously by Svelte at the start of every outro, which makes it
         * our only hook for starting an exit before the DOM has a chance to change.
         */
        get duration() {
            if (!isExiting) {
                isExiting = true
                const exit = handlers.onExit()

                if (exit) {
                    exit.then(() => {
                        isSafeToRemove = true
                    })
                } else {
                    reset()
                    return 0
                }
            }

            return holdDuration
        },

        tick: () => {
            if (!isExiting) return

            hold ??= findHoldAnimation(node)

            if (!hold || hold.playState !== "running") {
                reset()
                handlers.onEnter()
                return
            }

            if (!isSafeToRemove) return

            const animation = hold
            reset()
            handlers.onRemove()
            animation.finish()
        },
    }
}
