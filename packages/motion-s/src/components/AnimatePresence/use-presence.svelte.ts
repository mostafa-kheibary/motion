import {
    getPresenceContext,
    type PresenceContextProps,
} from "../../context/PresenceContext"

export type SafeToRemove = () => void

let presenceHookId = 0

export function usePresence(
    subscribe: boolean = true
): [true, null] | [true] | [false, SafeToRemove] {
    const context = getPresenceContext()

    if (context === null) return [true, null]

    const { isPresent, onExitComplete, register } = context
    const id = ++presenceHookId

    $effect(() => {
        if (subscribe) {
            return register(id)
        }
    })

    const safeToRemove = () =>
        subscribe && onExitComplete && onExitComplete(id)

    return !isPresent && onExitComplete ? [false, safeToRemove] : [true]
}

export function useIsPresent() {
    return isPresent(getPresenceContext())
}

export function isPresent(context: PresenceContextProps | null) {
    return context === null ? true : context.isPresent
}
