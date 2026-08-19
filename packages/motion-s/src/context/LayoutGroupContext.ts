import { getContext, setContext } from "svelte"
import type { NodeGroup } from "motion-dom"

export interface LayoutGroupContextProps {
    id?: string
    group?: NodeGroup
    forceRender?: VoidFunction
}

const key = Symbol("layout-group")

export function getLayoutGroupContext(): LayoutGroupContextProps {
    return (getContext(key) as LayoutGroupContextProps | undefined) ?? {}
}

export function setLayoutGroupContext(value: LayoutGroupContextProps) {
    setContext(key, value)
}

export const LayoutGroupContext = {
    get: getLayoutGroupContext,
    set: setLayoutGroupContext,
}
