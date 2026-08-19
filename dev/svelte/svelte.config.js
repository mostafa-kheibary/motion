import adapter from "@sveltejs/adapter-static"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"

/** @type {import('@sveltejs/kit').Config} */
const config = {
    preprocess: vitePreprocess(),
    compilerOptions: {
        runes: true,
    },
    kit: {
        adapter: adapter({
            fallback: "index.html",
        }),
        alias: {
            "motion-s": "../../packages/motion-s/src/index.ts",
        },
    },
}

export default config
