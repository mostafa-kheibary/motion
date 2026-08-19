import { motion, MotionConfig } from "motion-s"
export const styleA = {
    width: 100,
    height: 100,
    background: "blue",
};
export const device = {
    width: 600,
    height: 800,
    background: "white",
    transform: "scale(0.5)",
};
export const invert = (scale: number, point: number) => (point * 1) / scale;
export const invertScale = (scale: number) => (point) => {
    return { x: invert(scale, point.x), y: invert(scale, point.y) };
};
