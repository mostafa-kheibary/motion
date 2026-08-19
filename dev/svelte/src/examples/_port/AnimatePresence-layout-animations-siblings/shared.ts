import { motion, AnimatePresence, LayoutGroup } from "motion-s"
/**
 * An example of an AnimatePresence child animating in and out with shared layout
 * ensuring that layout update is shared with the sibling `motion.div layout`
 */
export const style = {
    width: 100,
    height: 100,
    background: "white",
    opacity: 1,
    borderRadius: 20,
    margin: 20,
};
