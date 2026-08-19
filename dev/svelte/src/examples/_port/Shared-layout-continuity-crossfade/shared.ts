import { motion, useCycle, AnimatePresence } from "motion-s"
export const animate = [
    {
        backgroundColor: "#09f",
        borderRadius: 10,
        opacity: 1,
    },
    {
        backgroundColor: "#90f",
        borderRadius: 100,
        opacity: 0.5,
    },
    {
        backgroundColor: "#f09",
        borderRadius: 0,
        opacity: 1,
    },
    {
        backgroundColor: "#9f0",
        borderRadius: 50,
        opacity: 0.5,
    },
];
export const styles = [
    {
        width: 100,
        height: 100,
        top: 100,
    },
    {
        width: 200,
        height: 200,
        left: 100,
    },
    {
        width: 100,
        height: 100,
        left: "calc(100vw - 100px)",
    },
    {
        width: 200,
        height: 200,
    },
];
