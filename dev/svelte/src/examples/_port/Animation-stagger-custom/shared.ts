import { wrap } from "$lib/react-port"
import { useAnimation, motion } from "motion-s"
export const count = 100;
export const len = Math.floor(Math.sqrt(count));
export const max = Math.hypot(len, len);
export const col = (v) => wrap(0, len, v);
export const row = (i) => Math.floor(i / len);
export const stagger = 0.1;
export let interval;
