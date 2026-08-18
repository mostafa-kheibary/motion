import { HTMLVisualElement, SVGVisualElement } from "motion-dom"
import type { CreateVisualElement, VisualElementOptions } from "../types"
import { isSVGComponent } from "./utils/is-svg-component"

export const createDomVisualElement: CreateVisualElement = (
    Component: string | any,
    options: VisualElementOptions<HTMLElement | SVGElement>
) => {
    const isSVG = options.isSVG ?? isSVGComponent(Component)

    return isSVG
        ? new SVGVisualElement(options)
        : new HTMLVisualElement(options, {
              allowProjection: true,
          })
}
