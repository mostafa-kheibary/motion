import {
    AnimationPlaybackControls,
    cancelMicrotask,
    microtask,
    motionValue,
    supportsScrollTimeline,
    supportsViewTimeline,
} from "motion-dom"
import { invariant } from "motion-utils"
import type { RefObject } from "../utils/safe-react-types"
import { scroll } from "../render/dom/scroll"
import type { ScrollInfoOptions } from "../render/dom/scroll/types"
import { offsetToViewTimelineRange } from "../render/dom/scroll/utils/offset-to-range"
import { useConstant } from "../utils/use-constant"

export interface UseScrollOptions
    extends Omit<ScrollInfoOptions, "container" | "target"> {
    container?: RefObject<HTMLElement | null>
    target?: RefObject<HTMLElement | null>
}

const createScrollMotionValues = () => ({
    scrollX: motionValue(0),
    scrollY: motionValue(0),
    scrollXProgress: motionValue(0),
    scrollYProgress: motionValue(0),
})

const isRefPending = (ref?: RefObject<HTMLElement | null>) => {
    if (!ref) return false
    return !ref.current
}

function makeAccelerateConfig(
    axis: "x" | "y",
    options: Omit<UseScrollOptions, "container" | "target">,
    container?: RefObject<HTMLElement | null>,
    target?: RefObject<HTMLElement | null>
) {
    return {
        factory: (animation: AnimationPlaybackControls) => {
            let cleanup: VoidFunction | undefined
            const start = () => {
                if (isRefPending(container) || isRefPending(target)) {
                    microtask.read(start)
                    return
                }
                cleanup = scroll(animation, {
                    ...options,
                    axis,
                    container: container?.current || undefined,
                    target: target?.current || undefined,
                })
            }
            microtask.read(start)
            return () => {
                cancelMicrotask(start)
                cleanup?.()
            }
        },
        times: [0, 1],
        keyframes: [0, 1],
        ease: (v: number) => v,
        duration: 1,
    }
}

function canAccelerateScroll(
    target?: RefObject<HTMLElement | null>,
    offset?: ScrollInfoOptions["offset"]
) {
    if (typeof window === "undefined") return false
    return target
        ? supportsViewTimeline() && !!offsetToViewTimelineRange(offset)
        : supportsScrollTimeline()
}

export function useScroll({
    container,
    target,
    ...options
}: UseScrollOptions = {}) {
    const values = useConstant(createScrollMotionValues)

    if (canAccelerateScroll(target, options.offset)) {
        values.scrollXProgress.accelerate = makeAccelerateConfig(
            "x",
            options,
            container,
            target
        )
        values.scrollYProgress.accelerate = makeAccelerateConfig(
            "y",
            options,
            container,
            target
        )
    }

    $effect.pre(() => {
        if (isRefPending(container) || isRefPending(target)) {
            let cleanup: VoidFunction | undefined
            const tryStart = () => {
                const containerPending = isRefPending(container)
                const targetPending = isRefPending(target)
                invariant(
                    !containerPending,
                    "Container ref is defined but not hydrated",
                    "use-scroll-ref"
                )
                invariant(
                    !targetPending,
                    "Target ref is defined but not hydrated",
                    "use-scroll-ref"
                )
                if (!containerPending && !targetPending) {
                    cleanup = scroll(
                        (
                            _progress: number,
                            {
                                x,
                                y,
                            }: {
                                x: { current: number; progress: number }
                                y: { current: number; progress: number }
                            }
                        ) => {
                            values.scrollX.set(x.current)
                            values.scrollXProgress.set(x.progress)
                            values.scrollY.set(y.current)
                            values.scrollYProgress.set(y.progress)
                        },
                        {
                            ...options,
                            container: container?.current || undefined,
                            target: target?.current || undefined,
                        }
                    )
                }
            }
            microtask.read(tryStart)
            return () => {
                cancelMicrotask(tryStart)
                cleanup?.()
            }
        }

        return scroll(
            (
                _progress: number,
                {
                    x,
                    y,
                }: {
                    x: { current: number; progress: number }
                    y: { current: number; progress: number }
                }
            ) => {
                values.scrollX.set(x.current)
                values.scrollXProgress.set(x.progress)
                values.scrollY.set(y.current)
                values.scrollYProgress.set(y.progress)
            },
            {
                ...options,
                container: container?.current || undefined,
                target: target?.current || undefined,
            }
        )
    })

    return values
}
