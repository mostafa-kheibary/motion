import { isBrowser } from "./is-browser"

export const useIsomorphicLayoutEffect = (
    fn: () => void | (() => void),
    _deps?: unknown[]
) => {
    if (isBrowser) {
        $effect.pre(fn)
    } else {
        $effect(fn)
    }
}
