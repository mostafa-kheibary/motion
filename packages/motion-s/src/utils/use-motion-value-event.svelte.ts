import { MotionValue, MotionValueEventCallbacks } from "motion-dom"

export function useMotionValueEvent<
    V,
    EventName extends keyof MotionValueEventCallbacks<V>
>(
    value: MotionValue<V>,
    event: EventName,
    callback: MotionValueEventCallbacks<V>[EventName]
) {
    $effect.pre(() => value.on(event, callback))
}
