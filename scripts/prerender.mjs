// Génère une page HTML complète par adresse (lisible par les moteurs de recherche), puis le plan du site.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssr = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
const SITE = 'https://elhadj-diallo.pages.dev'

const routes = ssr.seoRoutes()
for (const r of routes) {
  const html = template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, `<!--seo:start-->\n    ${ssr.headTags(r)}\n    <!--seo:end-->`)
    .replace('<div id="root"></div>', `<div id="root">${ssr.render(r.path)}</div>`)
  const file = r.path === '/' ? resolve(dist, 'index.html') : resolve(dist, `.${r.path}`, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

// Plan du site et robots.txt
const today = new Date().toISOString().slice(0, 10)
const urls = routes.map((r) => ({ loc: `${SITE}${r.path === '/' ? '/' : r.path + '/'}`, lastmod: r.date || today, priority: r.path === '/' ? '1.0' : r.path.split('/').length > 2 ? '0.7' : '0.8' }))
urls.push({ loc: `${SITE}/outils/powerdocu/`, lastmod: today, priority: '0.9' })
writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}\n</urlset>\n`)
writeFileSync(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pages générées : ${routes.length} + sitemap.xml`)
