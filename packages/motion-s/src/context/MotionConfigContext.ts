import type { Transition } from "motion-dom"
import type { TransformPoint } from "motion-utils"
import { getContext, setContext } from "svelte"

export type ReducedMotionConfig = "always" | "never" | "user"

export interface MotionConfigContext {
    transformPagePoint: TransformPoint
    isStatic: boolean
    transition?: Transition
    reducedMotion?: ReducedMotionConfig
    nonce?: string
    skipAnimations?: boolean
}

const key = Symbol("motion-config")

const defaultConfig: MotionConfigContext = {
    transformPagePoint: (p) => p,
    isStatic: false,
    reducedMotion: "never",
}

export function getMotionConfig(): MotionConfigContext {
    return (getContext(key) as MotionConfigContext | undefined) ?? defaultConfig
}

export function setMotionConfig(value: MotionConfigContext) {
    setContext(key, value)
}

export const MotionConfigContext = {
    get: getMotionConfig,
    set: setMotionConfig,
    default: defaultConfig,
}
