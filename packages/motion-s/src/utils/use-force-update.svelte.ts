import { frame } from "motion-dom"

export function useForceUpdate(): [VoidFunction, number] {
    let forcedRenderCount = $state(0)
    const forceRender = () => {
        forcedRenderCount++
    }
    const deferredForceRender = () => frame.postRender(forceRender)
    return [deferredForceRender, forcedRenderCount]
}
