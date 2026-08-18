import { useConstant } from "../../utils/use-constant"
import { createScopedWaapiAnimate } from "../animators/waapi/animate-style"
import { AnimationScope } from "motion-dom"

export function useAnimateMini<T extends Element = any>() {
    const scope: AnimationScope<T> = useConstant(() => ({
        current: null!,
        animations: [],
    }))

    const animate = useConstant(() => createScopedWaapiAnimate(scope))

    $effect(() => {
        return () => {
            scope.animations.forEach((animation) => animation.stop())
        }
    })

    return [scope, animate] as [AnimationScope<T>, typeof animate]
}
