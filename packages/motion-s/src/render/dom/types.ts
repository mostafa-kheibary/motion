import type { HTMLMotionComponents } from "../html/types"
import type { SVGMotionComponents } from "../svg/types"

export interface DOMVisualElementOptions {
    allowProjection?: boolean
    enableHardwareAcceleration?: boolean
}

export type DOMMotionComponents = HTMLMotionComponents & SVGMotionComponents
