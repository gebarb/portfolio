import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    base: "./",
    plugins: [react()],
    build: {
        outDir: "build",
    },
    css: {
        preprocessorOptions: {
            scss: {
                api: "modern-compiler",
                quietDeps: true,
                silenceDeprecations: ["import", "global-builtin", "if-function", "color-functions"],
            },
        },
    },
});
