import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    build: {
      cssMinify: false,
    },
    // O motor de movimento vem do repositório fisiovision como código TypeScript
    ssr: {
      noExternal: ["@fisiohub/fisiovision-engine"],
    },
  },
});
