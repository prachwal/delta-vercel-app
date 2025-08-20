import { defineConfig } from "vitest/config";
import { svelte } from "@sveltejs/vite-plugin-svelte";

export default defineConfig({
  plugins: [
    svelte({
      hot: !process.env.VITEST,
      compilerOptions: {
        runes: true,
      },
      prebundleSvelteLibraries: true,
    }),
  ],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/setupTests.ts"],
    include: ["src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    exclude: ["node_modules", "dist", ".svelte-kit", ".git", ".cache"],
    environmentOptions: {
      jsdom: {
        url: "http://localhost",
      },
    },
    reporters: ["verbose", "json"],
    outputFile: {
      json: "./test-results.json",
    },
    ui: true,
    open: false,
  },
  define: {
    "process.env.NODE_ENV": '"test"',
  },
  ssr: {
    noExternal: ["@testing-library/svelte", "svelte"],
  },
  resolve: {
    conditions: ["browser", "development"],
  },
});
