import type { RefObject } from "./safe-react-types"

type PossibleRef<T> = ((value: T) => void | (() => void)) | RefObject<T> | undefined

function setRef<T>(ref: PossibleRef<T>, value: T): void | (() => void) {
    if (typeof ref === "function") {
        return ref(value)
    } else if (ref !== null && ref !== undefined) {
        ref.current = value
    }
}

function composeRefs<T>(...refs: PossibleRef<T>[]) {
    return (node: T) => {
        const cleanups = refs.map((ref) => setRef(ref, node))
        return () => {
            for (let i = 0; i < cleanups.length; i++) {
                const cleanup = cleanups[i]
                if (typeof cleanup === "function") cleanup()
                else setRef(refs[i], null as T)
            }
        }
    }
}

export function useComposedRefs<T>(...refs: PossibleRef<T>[]) {
    return composeRefs(...refs)
}
