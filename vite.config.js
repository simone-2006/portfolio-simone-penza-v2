import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pageKeys, renderHead, renderMarkdown, renderStatic } from './scripts/pages-seo.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Pagine vere servite senza barra finale (/competenze), come fa la rewrite in vercel.json.
const cleanPages = pageKeys.map((key) => `/${key}`)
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

// Pagine interne: <head>, JSON-LD e testo statico generati dai dati del sito; /competenze.md in più.
const pagesSeo = () => ({
  name: 'pages-seo',
  transformIndexHtml(html) {
    const key = html.match(/<html[^>]*data-page="([^"]+)"/)?.[1]
    if (!key || !html.includes('<!-- page:head -->')) return html
    return html.replace('<!-- page:head -->', renderHead(key)).replace('<!-- page:static -->', renderStatic(key))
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
  plugins: [cleanUrls(), pagesSeo(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        ...Object.fromEntries(pageKeys.map((key) => [key, path.resolve(__dirname, `${key}/index.html`)])),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
