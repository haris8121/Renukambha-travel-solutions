import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use "/" for Netlify (root domain)
  // Change to "/Renukambha-travel-solutions/" if deploying to GitHub Pages
  base: "/",
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
