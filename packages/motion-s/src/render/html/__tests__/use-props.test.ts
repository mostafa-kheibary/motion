import { motionValue } from "motion-dom"
import { getHTMLProps } from "../use-props"

describe("HTML useProps", () => {
    test("should return correct styles for element", () => {
        const result = getHTMLProps(
            {
                style: {
                    x: motionValue(1),
                    y: motionValue(2),
                },
            },
            {
                x: 3,
            }
        )

        expect(result).toEqual({
            style: {
                transform: "translateX(3px)",
            },
        })
    })

    test("should apply CSS string styles", () => {
        const result = getHTMLProps(
            {
                style: "width: 100px; height: 100px; background: white",
            } as any,
            {}
        )

        expect(result.style).toMatchObject({
            width: "100px",
            height: "100px",
            background: "white",
        })
    })

    test("should camelCase dashed CSS string properties", () => {
        const result = getHTMLProps(
            {
                style: "background-color: red; border-radius: 8px",
            } as any,
            {}
        )

        expect(result.style).toMatchObject({
            backgroundColor: "red",
            borderRadius: "8px",
        })
    })

    test("drops style.background when backgroundColor is animated", () => {
        const result = getHTMLProps(
            {
                style: { background: "#fff", width: 100 },
            } as any,
            { backgroundColor: "#ff0099" }
        )

        expect(result.style.background).toBeUndefined()
        expect(result.style.backgroundColor).toBe("#ff0099")
        expect(result.style.width).toBe(100)
    })

    test("should generate new styles when a new visualState object is passed", () => {
        const a = getHTMLProps({}, { x: 100 } as any).style
        const b = getHTMLProps({}, { x: 100 } as any).style
        const c = getHTMLProps({}, { x: 200 } as any).style

        expect(a).toEqual(b)
        expect(a).not.toEqual(c)
        expect(a).toEqual({
            transform: "translateX(100px)",
        })
        expect(c).toEqual({
            transform: "translateX(200px)",
        })
    })

    test("should generate the correct props when drag is enabled", () => {
        expect(getHTMLProps({ drag: true }, { x: 3 })).toEqual({
            draggable: false,
            style: {
                transform: "translateX(3px)",
                userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",
                touchAction: "none",
            },
        })

        expect(getHTMLProps({ drag: "x" }, { x: 3 })).toEqual({
            draggable: false,
            style: {
                transform: "translateX(3px)",
                userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",
                touchAction: "pan-y",
            },
        })

        expect(getHTMLProps({ drag: "y" }, { x: 3 })).toEqual({
            draggable: false,
            style: {
                transform: "translateX(3px)",
                userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",
                touchAction: "pan-x",
            },
        })
    })
})
