import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    // Node only. Nothing under tests/social touches the DOM — the renderer's
    // visual assertions run inside a real Chromium page, not in jsdom.
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
