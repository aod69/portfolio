// Référencement : titre, description, aperçu et données structurées de chaque page.
import { links } from '../content'
import { getPosts } from './posts'

export interface Seo {
  path: string
  title: string
  description: string
  type: 'website' | 'article' | 'profile'
  date?: string
  jsonLd: object[]
}

const SITE = links.siteUrl
const IMAGE = `${SITE}/og-image.png`

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: links.name,
  alternateName: 'Elhadj Saidou Diallo',
  url: SITE,
  image: IMAGE,
  jobTitle: 'Consultant Power Platform',
  description: 'Consultant Power Platform & IA : Power Apps, Power Automate, Power BI, Dataverse, Copilot Studio.',
  email: `mailto:${links.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Pau', addressCountry: 'FR' },
  knowsAbout: ['Microsoft Power Platform', 'Power Apps', 'Power Automate', 'Power BI', 'Dataverse', 'Copilot Studio', 'SharePoint', 'ALM Power Platform', 'Documentation technique', 'Gestion de projet'],
  ...(links.linkedin ? { sameAs: [links.linkedin] } : {}),
}
const website = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: `${links.name} — Consultant Power Platform`, inLanguage: 'fr-FR', publisher: { '@id': `${SITE}/#person` } }

function crumbs(items: [string, string][]) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path === '/' ? '/' : path + '/'}` })) }
}

export function seoRoutes(): Seo[] {
  const posts = getPosts('fr')
  const pages: Seo[] = [
    {
      path: '/',
      title: 'Elhadj Diallo — Consultant Power Platform & IA',
      description: 'Consultant Power Platform à Pau : Power Apps, Power Automate, Power BI, Dataverse. Réalisations, ressources et outil gratuit de documentation technique Power Platform.',
      type: 'profile',
      jsonLd: [person, website, { '@type': 'ProfilePage', url: `${SITE}/`, mainEntity: { '@id': `${SITE}/#person` }, inLanguage: 'fr-FR' }],
    },
    {
      path: '/ressources',
      title: 'Ressources Power Platform : astuces, tutoriels et études de cas',
      description: 'Astuces Power Apps et Power Automate, bonnes pratiques ALM et études de cas d’applications Power Platform en production, par Elhadj Diallo.',
      type: 'website',
      jsonLd: [{ '@type': 'CollectionPage', url: `${SITE}/ressources/`, name: 'Ressources Power Platform', author: { '@id': `${SITE}/#person` }, hasPart: posts.map((p) => ({ '@type': 'TechArticle', headline: p.title, url: `${SITE}/ressources/${p.slug}/` })) }, crumbs([['Accueil', '/'], ['Ressources', '/ressources']]), person],
    },
    {
      path: '/outils',
      title: 'PowerDocu Viewer — documentation technique Power Platform gratuite',
      description: 'Générez la documentation d’une solution Power Platform depuis son export : applications, flux, tables Dataverse, diagrammes et contrôle qualité. Export Word, PDF ou HTML.',
      type: 'website',
      jsonLd: [
        { '@type': 'SoftwareApplication', name: 'PowerDocu Viewer', url: `${SITE}/outils/powerdocu/`, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, inLanguage: ['fr', 'en'], description: 'Documentation technique automatique des solutions Microsoft Power Platform : Power Apps, Power Automate, Dataverse. Diagrammes, contrôle qualité, export Word et PDF.', author: { '@id': `${SITE}/#person` } },
        crumbs([['Accueil', '/'], ['Outils', '/outils']]),
        person,
      ],
    },
  ]
  posts.forEach((p) => {
    pages.push({
      path: `/ressources/${p.slug}`,
      title: `${p.title}`,
      description: p.excerpt,
      type: 'article',
      date: p.date,
      jsonLd: [
        { '@type': 'TechArticle', headline: p.title, description: p.excerpt, datePublished: p.date, dateModified: p.date, inLanguage: 'fr-FR', keywords: ['Power Platform', p.tag].filter(Boolean).join(', '), url: `${SITE}/ressources/${p.slug}/`, image: IMAGE, author: { '@id': `${SITE}/#person` }, publisher: { '@id': `${SITE}/#person` } },
        crumbs([['Accueil', '/'], ['Ressources', '/ressources'], [p.title, `/ressources/${p.slug}`]]),
        person,
      ],
    })
  })
  return pages
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Balises <head> d'une page. */
export function headTags(s: Seo): string {
  const url = `${SITE}${s.path === '/' ? '/' : s.path + '/'}`
  const full = s.path === '/' ? s.title : `${s.title} | ${links.name}`
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': s.jsonLd }).replace(/</g, '\\u003c')
  return [
    `<title>${esc(full)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<meta name="author" content="${esc(links.name)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(links.name)} — Consultant Power Platform" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:locale:alternate" content="en_GB" />`,
    `<meta property="og:type" content="${s.type}" />`,
    `<meta property="og:title" content="${esc(full)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(links.name)} — Consultant Power Platform" />`,
    s.date ? `<meta property="article:published_time" content="${s.date}" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(full)}" />`,
    `<meta name="twitter:description" content="${esc(s.description)}" />`,
    `<meta name="twitter:image" content="${IMAGE}" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].filter(Boolean).join('\n    ')
}
