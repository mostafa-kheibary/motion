import { motionComponentSymbol } from "./symbol"

export function isMotionComponent(component: any) {
    return (
        component != null &&
        (typeof component === "object" || typeof component === "function") &&
        motionComponentSymbol in component
    )
}
