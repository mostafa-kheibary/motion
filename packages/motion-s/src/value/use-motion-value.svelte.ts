import { motionValue, MotionValue } from "motion-dom"
import { getMotionConfig } from "../context/MotionConfigContext"
import { useConstant } from "../utils/use-constant"

export function useMotionValue<T>(initial: T): MotionValue<T> {
    const value = useConstant(() => motionValue(initial))
    const { isStatic } = getMotionConfig()
    if (isStatic) {
        $effect(() => value.on("change", () => {}))
    }
    return value
}
