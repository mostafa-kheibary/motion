import { motion, AnimatePresence } from "motion-s"
/**
 * An example of a single-image, single-child image gallery using AnimatePresence
 */
export const variants = {
    enter: (delta: number) => ({
        x: delta > 0 ? 1000 : -1000,
        opacity: 0,
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
    },
    exit: (delta: number) => ({
        zIndex: 0,
        x: delta < 0 ? 1000 : -1000,
        opacity: 0,
    }),
};
export const images = [
    "https://d33wubrfki0l68.cloudfront.net/dd23708ebc4053551bb33e18b7174e73b6e1710b/dea24/static/images/wallpapers/shared-colors@2x.png",
    "https://d33wubrfki0l68.cloudfront.net/49de349d12db851952c5556f3c637ca772745316/cfc56/static/images/wallpapers/bridge-02@2x.png",
    "https://d33wubrfki0l68.cloudfront.net/594de66469079c21fc54c14db0591305a1198dd6/3f4b1/static/images/wallpapers/bridge-01@2x.png",
];
