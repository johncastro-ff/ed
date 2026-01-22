import { defineConfig, type PluginOption } from 'vite'
import react from '@vitejs/plugin-react'

const staticRoutes = [
  'home',
  'dailyboost',
  'golong',
  'grower',
  'ready',
  'recharge',
  'weighin',
]

const htmlRoutePlugin = (routes: string[]): PluginOption => {
  const rewrite = (url?: string) => {
    const clean = (url ?? '/').split('?')[0]
    if (clean === '/') return '/home.html'
    const hit = routes.find((route) => clean === `/${route}` || clean === `/${route}/`)
    return hit ? `/${hit}.html` : clean
  }

  return {
    name: 'html-route-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url)
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), htmlRoutePlugin(staticRoutes)],
   server: {
    allowedHosts: [
      'localhost',
      '.ngrok-free.app', // allow all ngrok free subdomains
      '.sg-host.com',
    ],
  },
})
