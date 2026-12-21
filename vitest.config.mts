import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Node only. Nothing under tests/social touches the DOM — the renderer's
    // visual assertions run inside a real Chromium page, not in jsdom.
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
