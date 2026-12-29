import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import contactHandler from './api/contact.js'

// Vercel serves api/contact.js in production. This runs the same function
// under `npm run dev`, so the contact form can be tested locally.
const devContactApi = () => ({
  name: 'dev-contact-api',
  apply: 'serve',
  configureServer(server) {
    const env = loadEnv(server.config.mode, process.cwd(), 'DISCORD_')
    Object.assign(process.env, env)
    server.middlewares.use('/api/contact', (req, res) => {
      let body = ''
      req.on('data', (chunk) => {
        body += chunk
        if (body.length > 10_000) req.destroy()
      })
      req.on('end', () => {
        req.body = body
        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
        }
        contactHandler(req, res)
      })
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    devContactApi(),
    // Recompress raster images + minify SVGs at build time (sources untouched).
    // GIFs are excluded on purpose: they're animated page backgrounds and
    // sharp would flatten them to a single frame here.
    ViteImageOptimizer({
      test: /\.(jpe?g|png|svg|webp|avif|tiff)$/i,
      png: { quality: 80 },
      jpeg: { quality: 80 },
      jpg: { quality: 80 },
    }),
  ],
  // BrowserRouter needs root-relative asset paths to resolve correctly from any
  // route (e.g. /projects/foo would break relative asset paths otherwise).
  base: "/",
  build: {
    rollupOptions: {
      output: {
        // Split rarely-changing libraries into their own long-cache chunks so
        // app-code deploys don't invalidate them, and the big animation lib
        // downloads in parallel with the app bundle.
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
