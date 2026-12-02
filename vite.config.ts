import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { API_UPSTREAM_URL } = loadEnv(mode, process.cwd(), '')
  const apiProxy = {
    target: API_UPSTREAM_URL || 'http://localhost:8080',
    changeOrigin: true,
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      proxy: {
        '/csrf': {
          ...apiProxy,
        },
        '/auth': {
          ...apiProxy,
        },
        '/users': {
          ...apiProxy,
        },
        '/agents': {
          ...apiProxy,
        },
      },
    },
    preview: {
      host: '0.0.0.0',
      port: Number(process.env.PORT) || 4173,
      strictPort: true,
      allowedHosts: ['localhost'],
    },
  }
})