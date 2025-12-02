// frontend/vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // This is the CRITICAL part for proxying requests
    proxy: {
      // Proxy all requests starting with '/api'
      '/api': {
        // Target URL of your back-end Express server
        target: 'http://localhost:5000',
        // Change the origin of the host header to the target URL
        changeOrigin: true, 
        // Optional: Rewrite the path if you needed to drop the '/api', 
        // but since your back-end uses '/api/users', we keep it as is.
      },
    },
  },
});