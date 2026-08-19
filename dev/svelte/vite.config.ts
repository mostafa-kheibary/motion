import { sveltekit } from "@sveltejs/kit/vite"
import path from "node:path"
import { defineConfig } from "vite"

export default defineConfig({
    plugins: [sveltekit()],
    server: {
        port: parseInt(process.env.TEST_PORT || "9992"),
        hmr: false,
        fs: {
            allow: [path.resolve(__dirname, "../..")],
        },
    },
    resolve: {
        alias: {
            "motion-s": path.resolve(
                __dirname,
                "../../packages/motion-s/src/index.ts"
            ),
        },
    },
})
