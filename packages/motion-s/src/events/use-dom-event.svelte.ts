import type { RefObject } from "../utils/safe-react-types"
import { addDomEvent } from "motion-dom"

export function useDomEvent(
    ref: RefObject<EventTarget | null>,
    eventName: string,
    handler?: EventListener | undefined,
    options?: AddEventListenerOptions
) {
    $effect(() => {
        const element = ref.current
        if (handler && element) {
            return addDomEvent(element, eventName, handler, options)
        }
    })
}
