import Motion from "./Motion.svelte"
import { motionComponentSymbol } from "./utils/symbol"

export interface MotionComponentOptions {
    forwardMotionProps?: boolean
    type?: "html" | "svg"
}

export function createMotionComponent(
    Component: any,
    options?: MotionComponentOptions
) {
    function Created($$anchor: any, $$props: any) {
        $$props.is = Component
        if (options?.forwardMotionProps) {
            $$props.forwardMotionProps = true
        }
        return (Motion as any)($$anchor, $$props)
    }
    ;(Created as any)[motionComponentSymbol] = Component
    return Created as typeof Motion
}
