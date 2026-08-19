import { wrap } from "$lib/react-port"
import { motion, AnimatePresence, useIsPresent } from "motion-s"
import type { Transition } from "motion-s"
/**
 * This demonstrates children with layoutId animating
 * back to their origin components
 */
export const params = new URLSearchParams(window.location.search);
export const instant = params.get("instant") || false;
export const partialEase = params.get("partial-ease") || false;
export const type = params.get("type") || "switch";
export let transition: Transition = instant ? { type: false } : { duration: 3 };
if (partialEase) {
    transition = {
        duration: 0.15,
        ease: () => 0.1,
    };
}
export const numColors = 3; // 4 * 4
export const makeColor = (hue) => `hsl(${hue}, 100%, 50%)`;
export const colors = Array.from(Array(numColors)).map((_, i) => makeColor(Math.round((360 / numColors) * i)));
export const background = {
    position: "fixed",
    top: "0",
    left: "0",
    bottom: "0",
    right: "0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#ccc",
};
export const container = {
    backgroundColor: "#eeeeee",
    borderRadius: "25px",
    width: "600px",
    height: "600px",
    margin: "0",
    padding: "0 20px 20px 0",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "space-between",
    listStyle: "none",
};
export const item = {
    padding: "20px",
    cursor: "pointer",
    margin: "20px 0 0 20px",
    flex: "1 1 90px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
};
export const overlay = {
    background: "rgba(0,0,0,0.6)",
    position: "fixed",
    top: "0",
    left: "0",
    bottom: "0",
    right: "0",
};
export const singleImageContainer: Record<string, any> = {
    position: "absolute",
    top: "0",
    left: "0",
    bottom: "0",
    right: "0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    pointerEvents: "none",
};
export const singleImage = {
    width: "500px",
    height: "300px",
    padding: 50,
};
export const child = {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "white",
    opacity: 0.5,
};
