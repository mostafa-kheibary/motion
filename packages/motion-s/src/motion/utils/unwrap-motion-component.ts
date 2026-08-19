import { isMotionComponent } from "./is-motion-component"
import { motionComponentSymbol } from "./symbol"

export function unwrapMotionComponent(component: any): any {
    if (isMotionComponent(component)) {
        return component[motionComponentSymbol]
    }
    return undefined
}
