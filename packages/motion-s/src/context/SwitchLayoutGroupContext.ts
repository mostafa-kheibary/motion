import type { Transition, IProjectionNode } from "motion-dom"
import { getContext, setContext } from "svelte"

export interface SwitchLayoutGroup {
    register?: (member: IProjectionNode) => void
    deregister?: (member: IProjectionNode) => void
}

export type SwitchLayoutGroupContext = SwitchLayoutGroup &
    InitialPromotionConfig

export type InitialPromotionConfig = {
    transition?: Transition
    shouldPreserveFollowOpacity?: (member: IProjectionNode) => boolean
}

const key = Symbol("switch-layout-group")

export function getSwitchLayoutGroupContext(): SwitchLayoutGroupContext {
    return (getContext(key) as SwitchLayoutGroupContext | undefined) ?? {}
}

export function setSwitchLayoutGroupContext(value: SwitchLayoutGroupContext) {
    setContext(key, value)
}

export const SwitchLayoutGroupContext = {
    get: getSwitchLayoutGroupContext,
    set: setSwitchLayoutGroupContext,
}
