import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { renderJsonLd, renderMarkdown, renderStatic } from './scripts/competenze-seo.mjs'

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

// /competenze: testo statico, JSON-LD e /competenze.md generati dai dati del sito.
const competenzeSeo = () => ({
  name: 'competenze-seo',
  transformIndexHtml(html) {
    if (!html.includes('<!-- competenze:static -->')) return html
    return html
      .replace('<!-- competenze:static -->', renderStatic())
      .replace('<!-- competenze:jsonld -->', renderJsonLd())
  },
  configureServer(server) {
    server.middlewares.use('/competenze.md', (_req, res) => {
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
      res.end(renderMarkdown())
    })
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'competenze.md', source: renderMarkdown() })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [cleanUrls(), competenzeSeo(), react(), tailwindcss()],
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
