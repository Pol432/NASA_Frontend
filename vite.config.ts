import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Configuración del proxy para evitar CORS
  server: {
    port: 5173,
    proxy: {
      // Todas las peticiones a /api se redirigen al backend
      '/api': {
        target: 'https://a-world-away-875254493396.us-central1.run.app',
        changeOrigin: true,
        secure: false,
        // Opcional: Log de requests
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('Proxying:', req.method, req.url, '→', options.target + req.url);
          });
        },
      },
    },
  },
})