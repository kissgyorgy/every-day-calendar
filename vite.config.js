import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    watch: { awaitWriteFinish: { stabilityThreshold: 80, pollInterval: 20 } },
  },
  build: { outDir: "build" },
})
