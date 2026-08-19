import { FollowValueOptions, MotionValue, SpringOptions } from "motion-dom"
import { useFollowValue } from "./use-follow-value.svelte"

type UseSpringOptions = SpringOptions &
    Pick<FollowValueOptions, "skipInitialAnimation">

export function useSpring(
    source: MotionValue<string> | MotionValue<number> | string | number,
    options: UseSpringOptions = {}
): MotionValue<string> | MotionValue<number> {
    return useFollowValue(source as any, {
        type: "spring",
        ...options,
    }) as MotionValue<string> | MotionValue<number>
}
