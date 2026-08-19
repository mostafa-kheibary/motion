import { getCurrentTreeVariants } from "./utils"
import { getMotionContext, type MotionContextProps } from "."
import type { MotionProps } from "../../motion/types"

export function createMotionContext<Instance>(
    props: MotionProps
): MotionContextProps<Instance> {
    const { initial, animate } = getCurrentTreeVariants(
        props,
        getMotionContext()
    )
    return { initial, animate }
}
