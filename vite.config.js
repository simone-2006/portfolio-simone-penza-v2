import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Pagine vere servite senza barra finale (/competenze), come fa la rewrite in vercel.json.
const cleanPages = ['/competenze']
const cleanUrls = () => {
  const rewrite = (req, _res, next) => {
    const [pathname, query = ''] = req.url.split('?')
    if (cleanPages.includes(pathname)) req.url = `${pathname}/index.html${query ? `?${query}` : ''}`
    next()
  }
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [cleanUrls(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        competenze: path.resolve(__dirname, 'competenze/index.html'),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
