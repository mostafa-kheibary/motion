import { cancelFrame, frame, FrameData } from "motion-dom"
import { getMotionConfig } from "../context/MotionConfigContext"

export type FrameCallback = (timestamp: number, delta: number) => void

export function useAnimationFrame(callback: FrameCallback) {
    let initialTimestamp = 0
    const { isStatic } = getMotionConfig()

    $effect(() => {
        if (isStatic) return
        const provideTimeSinceStart = ({ timestamp, delta }: FrameData) => {
            if (!initialTimestamp) initialTimestamp = timestamp
            callback(timestamp - initialTimestamp, delta)
        }
        frame.update(provideTimeSinceStart, true)
        return () => cancelFrame(provideTimeSinceStart)
    })
}
