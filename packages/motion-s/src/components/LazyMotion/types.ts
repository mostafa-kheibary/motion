import type { FeatureBundle } from "../../motion/features/types"

export type LazyFeatureBundle = () => Promise<FeatureBundle>

export interface LazyProps {
    children?: any
    features: FeatureBundle | LazyFeatureBundle
    strict?: boolean
}
