import { motion, AnimatePresence, LayoutGroup } from "motion-s"
/**
 * This is a stress test of snapshotting ability as components
 * animate between the two lists.
 */
export interface ListProps {
    list: number[];
    onItemClick: (id: number) => void;
    backgroundColor: string;
}
export const transition = {
    type: "spring",
    duration: 2,
};
export const styles = {
    container: {
        width: "70%",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "flex-end",
    },
    list: {
        width: 350,
        borderRadius: 10,
        padding: 10,
        backgroundColor: "#444444",
        display: "flex",
        listStyle: "none",
        flexDirection: "column",
    },
    item: {
        height: 50,
        width: 330,
        borderRadius: 5,
        margin: 10,
        zIndex: 1,
        z: 1,
        position: "relative",
    },
};
export function moveItem(id: number, targetListId: number, [a, b]: number[][], setLists: (lists: number[][]) => void): void {
    const targetList = targetListId === 0 ? a : b;
    const originList = targetListId === 0 ? b : a;
    const newOriginList = [...originList];
    const originIndex = newOriginList.indexOf(id);
    newOriginList.splice(originIndex, 1);
    const newTargetList = [...targetList];
    newTargetList.splice(0, 0, id);
    setLists(targetListId === 0
        ? [newTargetList, newOriginList]
        : [newOriginList, newTargetList]);
}
