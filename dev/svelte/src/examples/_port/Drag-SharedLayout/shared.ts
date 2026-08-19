import { motion } from "motion-s"
import type { Box } from "motion-s"
/**
 * This is an example of transferring drag status by tagging a component with layoutId
 */
export interface TargetProps {
    onProjectionUpdate: (box: Box) => void;
}
