import { getContext, setContext } from "svelte"
import type { CreateVisualElement } from "../render/types"

export interface LazyContextProps {
    renderer?: CreateVisualElement
    strict: boolean
}

const key = Symbol("lazy-context")
const defaultValue: LazyContextProps = { strict: false }

export function getLazyContext(): LazyContextProps {
    return (getContext(key) as LazyContextProps | undefined) ?? defaultValue
}

export function setLazyContext(value: LazyContextProps) {
    setContext(key, value)
}

export const LazyContext = {
    get: getLazyContext,
    set: setLazyContext,
}
