import { isMotionValue, MotionValue } from "motion-dom"
import { useCombineMotionValues } from "./use-combine-values.svelte"

export function useMotionTemplate(
    fragments: TemplateStringsArray,
    ...values: Array<MotionValue | number | string>
) {
    const numFragments = fragments.length

    function buildValue() {
        let output = ``
        for (let i = 0; i < numFragments; i++) {
            output += fragments[i]
            const value = values[i]
            if (value) {
                output += isMotionValue(value) ? value.get() : value
            }
        }
        return output
    }

    return useCombineMotionValues(values.filter(isMotionValue), buildValue)
}
