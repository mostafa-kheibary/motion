import { getContext, setContext } from "svelte"

const key = Symbol("deprecated-layout-group")

export function getDeprecatedLayoutGroupContext(): string | null {
    return (getContext(key) as string | undefined) ?? null
}

export function setDeprecatedLayoutGroupContext(value: string | null) {
    setContext(key, value)
}

export const DeprecatedLayoutGroupContext = {
    get: getDeprecatedLayoutGroupContext,
    set: setDeprecatedLayoutGroupContext,
}
