import gsap from "gsap"
/**
    Cold Start: GSAP

    This benchmarks cold start - when an animation library has to
    read values from the DOM.

    Run in private browsing mode to avoid browser plugins interfering with
    benchmark.
 */
export const box = {
    width: 10,
    height: 100,
    backgroundColor: "#fff",
};
export const boxContainer = {
    width: 100,
    height: 100,
};
export const num = 100;
