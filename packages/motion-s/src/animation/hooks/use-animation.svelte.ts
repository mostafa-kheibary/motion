import { LegacyAnimationControls } from "motion-dom"
import { useConstant } from "../../utils/use-constant"
import { animationControls } from "./animation-controls"

export function useAnimationControls(): LegacyAnimationControls {
    const controls = useConstant(animationControls)
    $effect.pre(() => {
        controls.mount()
    })
    return controls
}

export const useAnimation = useAnimationControls
