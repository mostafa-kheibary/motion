import { motion } from "../../render/components/motion/proxy"
import type {
    DOMMotionComponents,
    HTMLMotionProps,
    MotionConfigProps,
    MotionProps,
    SVGMotionProps,
} from "../../index"

type Expect<T extends true> = T
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B
    ? 1
    : 2
    ? true
    : false

type _HasClass = Expect<"class" extends keyof HTMLMotionProps<"div"> ? true : false>
type _HasAnimate = Expect<"animate" extends keyof HTMLMotionProps<"div"> ? true : false>
type _HasLayoutId = Expect<"layoutId" extends keyof MotionProps ? true : false>
type _HasDiv = Expect<"div" extends keyof DOMMotionComponents ? true : false>
type _HasSvg = Expect<"svg" extends keyof DOMMotionComponents ? true : false>
type _ConfigTransition = Expect<
    "transition" extends keyof MotionConfigProps ? true : false
>
type _SvgPath = Expect<"d" extends keyof SVGMotionProps<SVGPathElement> ? true : false>
type _ProxyDiv = Expect<
    Equal<typeof motion.div, DOMMotionComponents["div"]>
>

void 0 as unknown as _HasClass &
    _HasAnimate &
    _HasLayoutId &
    _HasDiv &
    _HasSvg &
    _ConfigTransition &
    _SvgPath &
    _ProxyDiv

describe("motion proxy types", () => {
    it("exposes DOM components on the proxy", () => {
        expect(typeof motion.div).toBe("function")
        expect(typeof motion.create).toBe("function")
    })
})
