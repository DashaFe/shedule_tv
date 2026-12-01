import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' — сборка работает на GitHub Pages при любом имени репозитория
export default defineConfig({
  base: './',
  plugins: [react()],
});
