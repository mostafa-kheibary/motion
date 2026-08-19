import { compile } from "svelte/compiler"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src")

function walk(dir, files = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) walk(full, files)
        else if (entry.name.endsWith(".svelte")) files.push(full)
    }
    return files
}

const files = walk(path.join(root, "examples"))
const failures = []
for (const file of files) {
    const source = fs.readFileSync(file, "utf8")
    try {
        compile(source, {
            filename: file,
            runes: true,
        })
    } catch (error) {
        failures.push({
            file: path.relative(root, file),
            message: error.message.split("\n")[0],
        })
    }
}

if (failures.length) {
    console.log(`FAIL ${failures.length}/${files.length}`)
    for (const failure of failures.slice(0, 80)) {
        console.log(`${failure.file}: ${failure.message}`)
    }
    if (failures.length > 80) console.log(`... ${failures.length - 80} more`)
    process.exitCode = 1
} else {
    console.log(`OK ${files.length} svelte files compiled`)
}
