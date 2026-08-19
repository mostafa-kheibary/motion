import "@testing-library/jest-dom/vitest"
import { vi } from "vitest"

;(globalThis as any).jest = vi

const pointerEventProps = ["isPrimary", "pointerType", "button"]
class PointerEventFake extends Event {
    constructor(type: any, props: any) {
        super(type, props)
        if (!props) return
        pointerEventProps.forEach((prop) => {
            if (props[prop] !== null) {
                ;(this as any)[prop] = props[prop]
            }
        })
    }
}
;(globalThis as any).PointerEvent = PointerEventFake

if (!(globalThis as any).ResizeObserver) {
    ;(globalThis as any).ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
    }
}

Object.defineProperty(globalThis, "scrollTo", {
    value: () => {},
    writable: true,
})

/**
 * Svelte drives transitions with WAAPI, and `AnimatePresence` defers removal via
 * an outro, so jsdom needs a stand-in. It's deliberately not defined on
 * `Element.prototype` so Motion's own `supportsWaapi()` check stays false and
 * animations keep running through the JS fallback, as they do in the other tests.
 */
const elementAnimations = new WeakMap<Element, Set<FakeAnimation>>()

class FakeAnimation {
    playState = "running"
    currentTime = 0
    effect: any
    onfinish: (() => void) | null = null
    oncancel: (() => void) | null = null
    private timeout: any

    constructor(
        private element: Element,
        keyframes: any,
        options: any
    ) {
        const duration =
            (typeof options === "number" ? options : options?.duration) || 0

        this.effect = {
            getTiming: () => ({ duration }),
            getComputedTiming: () => ({ duration }),
            getKeyframes: () => keyframes ?? [],
        }

        const animations = elementAnimations.get(element) ?? new Set()
        elementAnimations.set(element, animations)
        animations.add(this)

        if (duration <= 100) {
            this.timeout = setTimeout(() => this.finish(), duration)
            this.timeout?.unref?.()
        }
    }

    private clear() {
        clearTimeout(this.timeout)
        elementAnimations.get(this.element)?.delete(this)
    }

    finish() {
        if (this.playState !== "running") return
        this.playState = "finished"
        this.clear()
        this.onfinish?.()
    }

    cancel() {
        if (this.playState !== "running") return
        this.playState = "idle"
        this.clear()
        this.oncancel?.()
    }
}

for (const Constructor of [HTMLElement, SVGElement]) {
    Object.defineProperties(Constructor.prototype, {
        animate: {
            value(keyframes: any, options: any) {
                return new FakeAnimation(this, keyframes, options)
            },
            writable: true,
            configurable: true,
        },
        getAnimations: {
            value() {
                return Array.from(elementAnimations.get(this) ?? [])
            },
            writable: true,
            configurable: true,
        },
    })
}
