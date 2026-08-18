import type { RefObject } from "./safe-react-types"
import { inView, type InViewOptions } from "../render/dom/viewport"

export interface UseInViewOptions
    extends Omit<InViewOptions, "root" | "amount"> {
    root?: RefObject<Element | null>
    once?: boolean
    amount?: "some" | "all" | number
    initial?: boolean
}

export function useInView(
    ref: RefObject<Element | null>,
    {
        root,
        margin,
        amount,
        once = false,
        initial = false,
    }: UseInViewOptions = {}
) {
    let isInView = $state(initial)

    $effect(() => {
        if (!ref.current || (once && isInView)) return

        const onEnter = () => {
            isInView = true
            return once ? undefined : () => {
                isInView = false
            }
        }

        const options: InViewOptions = {
            root: (root && root.current) || undefined,
            margin,
            amount,
        }

        return inView(ref.current, onEnter, options)
    })

    return isInView
}
