import { frame, MotionValue } from "motion-dom"
import { useMotionValueEvent } from "../utils/use-motion-value-event.svelte"
import { useMotionValue } from "./use-motion-value.svelte"

export function useVelocity(value: MotionValue<number>): MotionValue<number> {
    const velocity = useMotionValue(value.getVelocity())

    const updateVelocity = () => {
        const latest = value.getVelocity()
        velocity.set(latest)
        if (latest) frame.update(updateVelocity)
    }

    useMotionValueEvent(value, "change", () => {
        frame.update(updateVelocity, false, true)
    })

    return velocity
}
