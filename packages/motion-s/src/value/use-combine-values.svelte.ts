import { cancelFrame, frame, MotionValue } from "motion-dom"
import { useMotionValue } from "./use-motion-value.svelte"

export function useCombineMotionValues<R>(
    values: MotionValue[],
    combineValues: () => R
) {
    const value = useMotionValue(combineValues())
    const updateValue = () => value.set(combineValues())
    updateValue()

    $effect.pre(() => {
        const scheduleUpdate = () => frame.preRender(updateValue, false, true)
        const subscriptions = values.map((v) => v.on("change", scheduleUpdate))
        return () => {
            subscriptions.forEach((unsubscribe) => unsubscribe())
            cancelFrame(updateValue)
        }
    })

    return value
}
