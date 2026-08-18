import { animate, animateMini, inView, scroll, scrollInfo } from "./dom"

test("re-exports vanilla APIs from framer-motion/dom", () => {
    expect(typeof animate).toBe("function")
    expect(typeof animateMini).toBe("function")
    expect(typeof inView).toBe("function")
    expect(typeof scroll).toBe("function")
    expect(typeof scrollInfo).toBe("function")
})
