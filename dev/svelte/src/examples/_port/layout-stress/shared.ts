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
    width: "200px",
    height: "200px",
};
export const expandedStyles = {
    width: "500px",
    height: "500px",
};
export const baseOffset = "10px";
export const expandedOffset = "100px";
