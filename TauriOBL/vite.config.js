import { defineConfig } from 'vite';

export default defineConfig({
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true, // не брать другой, если занят
  },
  envPrefix: ['VITE_', 'TAURI_'],
});