// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const nitroOptions = {
  preset: process.env.NITRO_PRESET ?? "cloudflare-module",
  rolldownConfig: {
    plugins: [{
      name: "normalize-tr46-punycode-import",
      transform(source: string, id: string) {
        if (id.replace(/\\/g, "/").includes("/node_modules/tr46/index.js")) {
          return source.replace('require("punycode/")', 'require("punycode")');
        }
      },
    }],
  },
};

export default defineConfig({
  nitro: nitroOptions,
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    optimizeDeps: {
      exclude: ["mongodb", "nodemailer"],
    },
    ssr: {
      // Keep these as native Node requires — do NOT bundle into SSR chunk
      external: ["mongodb", "nodemailer", "bson", "mongodb-connection-string-url"],
    },
  },
});
