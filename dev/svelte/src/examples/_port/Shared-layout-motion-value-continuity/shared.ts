import { motion } from "motion-s"
export interface ItemProps {
    i: number;
    title: string;
    selected: number;
    color: string;
    setSelected: (i: number) => void;
}
export const screens = [
    {
        title: "One",
        color: "#ff0055",
    },
    {
        title: "Two",
        color: "#0099ff",
    },
    {
        title: "Threeeee",
        color: "#22cc88",
    },
    {
        title: "Four",
        color: "#ffaa00",
    },
];
