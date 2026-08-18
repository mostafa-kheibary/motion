import {
    hasReducedMotionListener,
    initPrefersReducedMotion,
    prefersReducedMotion,
} from "motion-dom"
import { warnOnce } from "motion-utils"

export function useReducedMotion() {
    !hasReducedMotionListener.current && initPrefersReducedMotion()
    const shouldReduceMotion = prefersReducedMotion.current

    if (process.env.NODE_ENV !== "production") {
        warnOnce(
            shouldReduceMotion !== true,
            "You have Reduced Motion enabled on your device. Animations may not appear as expected.",
            "reduced-motion-disabled"
        )
    }

    return shouldReduceMotion
}
