import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["*", "8b4b-223-188-49-116.ngrok-free.app"],
  },
});
