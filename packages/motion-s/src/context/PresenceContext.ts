import { getContext, setContext } from "svelte"
import type { PresenceContextProps } from "motion-dom"

export type { PresenceContextProps }

const key = Symbol("presence-context")

export function getPresenceContext(): PresenceContextProps | null {
    return (getContext(key) as PresenceContextProps | undefined) ?? null
}

export function setPresenceContext(value: PresenceContextProps | null) {
    setContext(key, value)
}

export function snapshotPresence(
    presence: PresenceContextProps | null
): PresenceContextProps | null {
    if (!presence) return presence
    return {
        id: presence.id,
        initial: presence.initial,
        isPresent: presence.isPresent,
        custom: presence.custom,
        onExitComplete: presence.onExitComplete,
        register: presence.register,
        presenceAffectsLayout: presence.presenceAffectsLayout,
    }
}

export const PresenceContext = {
    get: getPresenceContext,
    set: setPresenceContext,
}
