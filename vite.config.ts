import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [react(), dts({ include: ["src/index.ts", "src/components"] })],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "EthanComponents",
      formats: ["es", "umd"],
      // .cjs for the UMD build, because this package is "type": "module"
      // and Node would otherwise read a .js file as ESM.
      fileName: (format) => `ethan-components.${format}.${format === "umd" ? "cjs" : "js"}`,
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "ReactJSXRuntime",
        },
      },
    },
  },
});
