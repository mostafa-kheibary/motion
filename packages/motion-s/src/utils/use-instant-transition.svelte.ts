import { frame } from "motion-dom"
import { MotionGlobalConfig } from "motion-utils"
import { useInstantLayoutTransition } from "../projection/use-instant-layout-transition"

export function useInstantTransition() {
    let forcedRenderCount = $state(0)
    const startInstantLayoutTransition = useInstantLayoutTransition()
    let unlockOnFrame = -1

    $effect(() => {
        const count = forcedRenderCount
        frame.postRender(() =>
            frame.postRender(() => {
                if (count !== unlockOnFrame) return
                MotionGlobalConfig.instantAnimations = false
            })
        )
    })

    return (callback: () => void) => {
        startInstantLayoutTransition(() => {
            MotionGlobalConfig.instantAnimations = true
            forcedRenderCount++
            callback()
            unlockOnFrame = forcedRenderCount
        })
    }
}

export function disableInstantTransitions() {
    MotionGlobalConfig.instantAnimations = false
}
