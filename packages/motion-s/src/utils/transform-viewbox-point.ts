import type { Point, TransformPoint } from "motion-utils"
import type { RefObject } from "./safe-react-types"

export function transformViewBoxPoint(
    svgRef: RefObject<SVGSVGElement | null>
): TransformPoint {
    return (point: Point): Point => {
        const svg = svgRef.current
        if (!svg) {
            return point
        }

        const viewBox = svg.viewBox?.baseVal
        if (!viewBox || (viewBox.width === 0 && viewBox.height === 0)) {
            return point
        }

        const bbox = svg.getBoundingClientRect()
        if (bbox.width === 0 || bbox.height === 0) {
            return point
        }

        const scaleX = viewBox.width / bbox.width
        const scaleY = viewBox.height / bbox.height
        const svgX = bbox.left + window.scrollX
        const svgY = bbox.top + window.scrollY

        return {
            x: (point.x - svgX) * scaleX + svgX,
            y: (point.y - svgY) * scaleY + svgY,
        }
    }
}
