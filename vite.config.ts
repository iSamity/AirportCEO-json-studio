import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/Airplane-json-studio/",
  plugins: [tailwindcss()],
});
