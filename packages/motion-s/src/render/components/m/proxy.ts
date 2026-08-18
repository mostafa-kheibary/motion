import { createMotionComponent } from "../../../motion/create-motion-component"
import { motionComponentSymbol } from "../../../motion/utils/symbol"
import * as tags from "../motion/namespace"

for (const tag in tags) {
    ;(tags as any)[tag][motionComponentSymbol] = tag
}

export { createMotionComponent }

export const m = Object.assign(
    function deprecatedM(Component: any, options?: any) {
        return createMotionComponent(Component, options)
    },
    tags,
    { create: createMotionComponent }
)
