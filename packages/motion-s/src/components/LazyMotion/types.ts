import type { FeatureBundle } from "../../motion/features/types"
import type { Snippet } from "svelte"

export type LazyFeatureBundle = () => Promise<FeatureBundle>

export interface LazyProps {
    children?: Snippet
    features: FeatureBundle | LazyFeatureBundle
    strict?: boolean
}
