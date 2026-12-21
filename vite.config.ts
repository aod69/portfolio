import { readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Adresse publique du site : à changer quand le nom de domaine sera branché.
const SITE_URL = 'https://elhadj-diallo.pages.dev'

// Génère sitemap.xml et robots.txt à chaque build, à partir des fichiers de src/posts.
function sitemap(): Plugin {
  return {
    name: 'sitemap',
    apply: 'build',
    closeBundle() {
      const posts = readdirSync(resolve(__dirname, 'src/posts'))
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .map((f) => `/ressources/${f.replace(/\.md$/, '')}`)
      const urls = ['/', '/ressources', '/outils', '/outils/powerdocu/', ...posts]
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`)
        .join('\n')}\n</urlset>\n`
      writeFileSync(resolve(__dirname, 'dist/sitemap.xml'), xml)
      writeFileSync(resolve(__dirname, 'dist/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap()],
})
