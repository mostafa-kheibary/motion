import { collectMotionValues } from "motion-dom"
import { useCombineMotionValues } from "./use-combine-values.svelte"

export function useComputed<O>(compute: () => O) {
    collectMotionValues.current = []
    compute()
    const value = useCombineMotionValues(collectMotionValues.current, compute)
    collectMotionValues.current = undefined
    return value
}
