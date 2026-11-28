import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Plugin menyediakan dukungan transformasi JSX dan pembaruan React saat development.
  plugins: [react()],
  base: "/company-profile-reactjs/", // Ganti dengan path dasar aplikasi Anda
});