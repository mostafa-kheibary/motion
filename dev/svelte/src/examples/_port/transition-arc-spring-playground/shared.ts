import { arc, motion } from "motion-s"
export type Direction = (typeof DIRECTIONS)[number];
export const DIRECTIONS = ["auto", "cw", "ccw"] as const;
export const containerStyle: Record<string, any> = {
    display: "grid",
    gridTemplateColumns: "1fr 300px",
    height: "100vh",
    fontFamily: "ui-sans-serif, system-ui, sans-serif",
};
export const stageStyle: Record<string, any> = {
    position: "relative",
    background: "#fafafa",
    borderRight: "1px solid #eee",
    overflow: "hidden",
};
export const panelStyle: Record<string, any> = {
    padding: 20,
    overflowY: "auto",
};
export const toggleBtn: Record<string, any> = {
    position: "absolute",
    top: 16,
    left: 16,
    padding: "8px 14px",
    borderRadius: 4,
    border: "1px solid #ccc",
    background: "#fff",
    font: "500 13px ui-sans-serif",
    cursor: "pointer",
};
export const codeStyle: Record<string, any> = {
    marginTop: 20,
    padding: 12,
    background: "#111",
    color: "#9ee9b8",
    borderRadius: 4,
    font: "12px/1.5 ui-monospace, monospace",
    whiteSpace: "pre",
};
