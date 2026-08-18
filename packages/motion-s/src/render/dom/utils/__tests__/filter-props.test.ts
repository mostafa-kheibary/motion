import * as fs from "fs"
import * as path from "path"

describe("filter-props", () => {
    it("should not use statically-analyzable require for @emotion/is-prop-valid", () => {
        const source = fs.readFileSync(
            path.resolve(__dirname, "../filter-props.ts"),
            "utf8"
        )
        expect(source).not.toMatch(
            /require\s*\(\s*["'`]@emotion\/is-prop-valid["'`]\s*\)/
        )
    })
})
