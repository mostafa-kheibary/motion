import { AnimationScope } from "motion-dom"
import { useConstant } from "../../utils/use-constant"
import { useReducedMotionConfig } from "../../utils/reduced-motion/use-reduced-motion-config.svelte"
import { getMotionConfig } from "../../context/MotionConfigContext"
import { createScopedAnimate } from "../animate"

export function useAnimate<T extends Element = any>() {
    const scope: AnimationScope<T> = useConstant(() => ({
        current: null!,
        animations: [],
    }))

    const reduceMotion = useReducedMotionConfig() ?? undefined
    const { skipAnimations } = getMotionConfig()
    const animate = createScopedAnimate({
        scope,
        reduceMotion,
        skipAnimations,
    })

    $effect(() => {
        return () => {
            scope.animations.forEach((animation) => animation.stop())
            scope.animations.length = 0
        }
    })

    return [scope, animate] as [AnimationScope<T>, typeof animate]
}
