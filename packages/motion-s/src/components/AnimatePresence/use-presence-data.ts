import { getPresenceContext } from "../../context/PresenceContext"

export function usePresenceData() {
    const context = getPresenceContext()
    return context ? context.custom : undefined
}
