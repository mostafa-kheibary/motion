import { warnOnce } from "motion-utils"
import type { RefObject } from "../../utils/safe-react-types"
import { useScroll } from "../use-scroll.svelte"

export function useElementScroll(ref: RefObject<HTMLElement | null>) {
    if (process.env.NODE_ENV === "development") {
        warnOnce(
            false,
            "useElementScroll is deprecated. Convert to useScroll({ container: ref })."
        )
    }
    return useScroll({ container: ref })
}
