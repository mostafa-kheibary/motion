import { animations } from "../../motion/features/animations"
import { gestureAnimations } from "../../motion/features/gestures"
import type { FeatureBundle } from "../../motion/features/types"
import { createDomVisualElement } from "./create-visual-element"

export const domAnimation: FeatureBundle = {
    renderer: createDomVisualElement,
    ...animations,
    ...gestureAnimations,
}
