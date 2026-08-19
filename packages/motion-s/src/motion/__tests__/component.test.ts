import { render } from "@testing-library/svelte"
import { motionValue } from "motion-dom"
import { motion } from "../../render/components/motion/proxy"

describe("motion component rendering and styles", () => {
    it("renders", () => {
        const { container } = render(motion.div)
        expect(container.querySelector("div")).toBeTruthy()
    })

    it("applies CSS string style", () => {
        const { container } = render(motion.div, {
            props: {
                style: "width: 100px; height: 100px; background: white",
            },
        })
        const el = container.querySelector("div")
        expect(el, container.innerHTML).toBeTruthy()
        expect(el).toHaveStyle({
            width: "100px",
            height: "100px",
            background: "white",
        })
    })

    it("applies motion values from style", () => {
        const x = motionValue(100)
        const { container } = render(motion.div, {
            props: { style: { x } },
        })
        const el = container.querySelector("div")
        expect(el, container.innerHTML).toBeTruthy()
        expect(el).toHaveStyle("transform: translateX(100px)")
    })

    it("renders motion.create without throwing", () => {
        const MotionDiv = motion.create("div")
        const { container } = render(MotionDiv, {
            props: { id: "myCreatedMotionDiv" },
        })
        const el = container.querySelector("#myCreatedMotionDiv")
        expect(el, container.innerHTML).toBeTruthy()
    })

    it("creates a unique component per tag via the proxy", () => {
        const paragraph = render(motion.p)
        expect(paragraph.container.querySelector("p")).toBeTruthy()
        paragraph.unmount()

        const svg = render(motion.svg)
        expect(svg.container.querySelector("svg")).toBeTruthy()
        svg.unmount()

        expect(motion.div).toBe(motion.div)
        expect(motion.div).not.toBe(motion.span)
    })
})
