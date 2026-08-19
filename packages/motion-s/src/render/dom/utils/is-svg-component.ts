import { lowercaseSVGElements } from "../../svg/lowercase-elements"

export function isSVGComponent(Component: string | any) {
    if (typeof Component !== "string" || Component.includes("-")) {
        return false
    } else if (
        lowercaseSVGElements.indexOf(Component) > -1 ||
        /[A-Z]/u.test(Component)
    ) {
        return true
    }

    return false
}
