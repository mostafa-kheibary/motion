import { mix, motion, useViewportScroll, useSpring, useTransform } from "motion-s"
export const randomInt = (min, max) => Math.round(mix(min, max, Math.random()));
export const generateParagraphLength = () => randomInt(10, 40);
export const generateWordLength = () => randomInt(20, 100);
// Randomly generate some paragraphs of word lengths
export const paragraphs = Array.from(Array(40)).map(() => {
    return Array.from(Array(generateParagraphLength())).map(generateWordLength);
});
