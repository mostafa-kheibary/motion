import { loadFeatures } from "../../../motion/features/load-features"
import { createMotionComponent } from "../../../motion/create-motion-component"
import { motionComponentSymbol } from "../../../motion/utils/symbol"
import { featureBundle } from "./feature-bundle"
import * as tags from "./namespace"

loadFeatures(featureBundle)

for (const tag in tags) {
    ;(tags as any)[tag][motionComponentSymbol] = tag
}

export { createMotionComponent }

export const motion = Object.assign(
    function deprecatedMotion(Component: any, options?: any) {
        return createMotionComponent(Component, options)
    },
    tags,
    { create: createMotionComponent }
)
