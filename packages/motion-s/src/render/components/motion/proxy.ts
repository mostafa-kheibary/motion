import { loadFeatures } from "../../../motion/features/load-features"
import { createMotionComponent } from "../../../motion/create-motion-component"
import { createMotionProxy } from "../create-proxy"
import { featureBundle } from "./feature-bundle"

loadFeatures(featureBundle)

export { createMotionComponent }

export const motion = /*@__PURE__*/ createMotionProxy()
