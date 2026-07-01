import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/AirportCEO-json-studio/",
  plugins: [tailwindcss()],
});
