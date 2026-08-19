import { AnimatePresence, LayoutGroup, motion } from "motion-s"
/**
 * This demonstrates container components correctly animating
 * resize when children are added/removed/expanded
 */
export interface ItemProps {
    i: number;
}
export const items = [0, 1, 2];
