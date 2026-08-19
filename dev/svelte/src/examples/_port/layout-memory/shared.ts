import { wrap } from "$lib/react-port"
import { motion, MotionConfig } from "motion-s"
export const containerStyles = {
    display: "flex",
    flexWrap: "wrap",
    width: "1000px",
    height: "4000px",
    overflow: "hidden",
    justifyContent: "flex-start",
    alignItems: "flex-start",
};
export const baseStyles = {
    width: "var(--width)",
    height: "var(--height)",
};
export const baseOffset = "var(--offset)";
