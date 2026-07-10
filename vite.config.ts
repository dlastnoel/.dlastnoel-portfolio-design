import { reactRouter } from "@react-router/dev/vite";
import UnoCSS from 'unocss/vite'
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    reactRouter(),
    UnoCSS(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
});
