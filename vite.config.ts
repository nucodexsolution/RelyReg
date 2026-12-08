import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
  },
  server: {
    port: 1006,
    host: true,
  },
  preview: {
    port: 1006,
    host: true,
  },
});
