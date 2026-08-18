import { getContext, setContext } from "svelte"
import type { VisualElement } from "motion-dom"

export interface MotionContextProps<Instance = unknown> {
    visualElement?: VisualElement<Instance>
    initial?: false | string | string[]
    animate?: string | string[]
}

const key = Symbol("motion-context")
const defaultValue: MotionContextProps = {}

export function getMotionContext(): MotionContextProps {
    return (getContext(key) as MotionContextProps | undefined) ?? defaultValue
}

export function setMotionContext(value: MotionContextProps) {
    setContext(key, value)
}

export const MotionContext = {
    get: getMotionContext,
    set: setMotionContext,
}
