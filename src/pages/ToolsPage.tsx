import { links } from '../content'
import { useLang, useTitle } from '../lib/i18n'

const wrap = 'max-w-[1160px] mx-auto px-6'
const TOOL_URL = '/outils/powerdocu/'
const ZIP_URL = '/downloads/powerdocu-viewer.zip'
const SOURCE_URL = 'https://github.com/modery/PowerDocu'

const t = {
  fr: {
    title: 'Outils',
    eyebrow: 'Outil gratuit',
    name: 'PowerDocu Viewer',
    lead:
      "Transforme un export PowerDocu en documentation technique navigable : toutes les pages au même style, une arborescence classée et les sources de données regroupées par catégorie (Dataverse, SharePoint, Excel, Outlook…).",
    open: "Ouvrir l'outil en ligne",
    download: 'Télécharger le script (ZIP)',
    privacy: "En ligne, le ZIP est lu uniquement dans votre navigateur : rien n'est envoyé sur internet. Utilisable pour des documentations confidentielles.",
    previewAlt: "Aperçu du viewer sur une solution de démonstration",
    featuresTitle: 'Ce que fait l’outil',
    features: [
      ['Rendu uniforme', 'Même police, mêmes titres, tableaux lisibles et défilants, code mis en forme, thème clair ou sombre sur toutes les pages.'],
      ['Arborescence classée', 'Solution, applications canvas et pilotées par modèle, flux cloud et de bureau, agents Copilot Studio, tables Dataverse, ressources web, diagrammes.'],
      ['Sources par catégorie', 'Détection automatique des connecteurs et sources : Dataverse (tables, choix, vues), SharePoint, Excel, Outlook, Teams, SQL Server, Approbations…'],
      ['Rien n’est omis', 'Les pages qui n’entrent dans aucune catégorie restent accessibles sous « Autres pages ».'],
      ['Recherche', 'Dans l’arborescence et dans les titres de toutes les pages, avec la touche /.'],
      ['Navigation fluide', 'Diagrammes zoomables, liens internes conservés, fil d’Ariane, précédent / suivant, affichage mobile.'],
      ['Documentation à télécharger', 'Depuis la version en ligne, récupérez un ZIP prêt à partager : pages restylées et viewer hors ligne.'],
      ['Français / anglais', 'Interface, arborescence et catégories disponibles dans les deux langues, en un clic.'],
    ],
    howTitle: 'Mode opératoire',
    onlineTitle: 'Option 1 — En ligne, sans installation',
    online: [
      'Dans PowerDocu, documentez votre solution au format HTML.',
      'Compressez le dossier de l’export en ZIP (clic droit › Compresser).',
      'Ouvrez l’outil en ligne et déposez le ZIP.',
      'Naviguez avec l’arborescence, la recherche (touche /) et le zoom sur les diagrammes.',
      'Cliquez sur « Télécharger la documentation (ZIP) » pour récupérer la version restylée, consultable hors ligne via viewer.html.',
    ],
    localTitle: 'Option 2 — Sur votre poste (Windows)',
    local: [
      'Installez Python 3.8 ou plus récent en cochant « Add Python to PATH ».',
      'Téléchargez et décompressez le script ci-dessus.',
      'Glissez le ZIP ou le dossier de l’export sur GenererViewer.bat.',
      'La documentation s’ouvre. Ensuite, double-cliquez sur viewer.html dans le dossier de l’export.',
    ],
    cli: 'En ligne de commande :',
    notesTitle: 'Bon à savoir',
    notes: [
      'Le script modifie les pages en place et peut être relancé sans risque. Gardez une copie de l’export si vous voulez l’original intact.',
      'viewer.html doit rester à la racine de l’export. Pour publier la documentation, copiez tout le dossier.',
    ],
    credit: 'Basé sur les exports de',
    contact: 'Une question ou une idée d’amélioration ?',
  },
  en: {
    title: 'Tools',
    eyebrow: 'Free tool',
    name: 'PowerDocu Viewer',
    lead:
      'Turns a PowerDocu export into navigable technical documentation: every page in the same style, an organised tree and data sources grouped by category (Dataverse, SharePoint, Excel, Outlook…).',
    open: 'Open the online tool',
    download: 'Download the script (ZIP)',
    privacy: 'Online, the ZIP is read only in your browser: nothing is uploaded. Safe for confidential documentation.',
    previewAlt: 'Preview of the viewer on a demo solution',
    featuresTitle: 'What it does',
    features: [
      ['Consistent rendering', 'Same font, same headings, readable scrolling tables, formatted code, light or dark theme on every page.'],
      ['Organised tree', 'Solution, canvas and model-driven apps, cloud and desktop flows, Copilot Studio agents, Dataverse tables, web resources, diagrams.'],
      ['Sources by category', 'Connectors and data sources detected automatically: Dataverse (tables, choices, views), SharePoint, Excel, Outlook, Teams, SQL Server, Approvals…'],
      ['Nothing left out', 'Pages that fit no category stay available under “Other pages”.'],
      ['Search', 'Across the tree and the headings of every page, with the / key.'],
      ['Smooth navigation', 'Zoomable diagrams, internal links preserved, breadcrumb, back / forward, mobile layout.'],
      ['Downloadable documentation', 'From the online version, get a ready-to-share ZIP: restyled pages and an offline viewer.'],
      ['French / English', 'Interface, tree and categories available in both languages, in one click.'],
    ],
    howTitle: 'How to use it',
    onlineTitle: 'Option 1 — Online, nothing to install',
    online: [
      'In PowerDocu, document your solution in HTML format.',
      'Compress the export folder into a ZIP (right-click › Compress).',
      'Open the online tool and drop the ZIP.',
      'Browse with the tree, search (/ key) and diagram zoom.',
      'Click “Download the documentation (ZIP)” to get the restyled version, viewable offline through viewer.html.',
    ],
    localTitle: 'Option 2 — On your computer (Windows)',
    local: [
      'Install Python 3.8 or later, ticking “Add Python to PATH”.',
      'Download and unzip the script above.',
      'Drag the export ZIP or folder onto GenererViewer.bat.',
      'The documentation opens. Afterwards, double-click viewer.html in the export folder.',
    ],
    cli: 'From the command line:',
    notesTitle: 'Good to know',
    notes: [
      'The script updates the pages in place and is safe to rerun. Keep a copy of the export if you want the original untouched.',
      'viewer.html must stay at the root of the export. To publish the documentation, copy the whole folder.',
    ],
    credit: 'Built on exports from',
    contact: 'A question or an idea for improvement?',
  },
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-col gap-3">
      {items.map((s, i) => (
        <li key={s} className="flex gap-3 items-start">
          <span className="shrink-0 w-7 h-7 rounded-lg bg-accent-soft text-accent-ink font-display font-bold text-sm flex items-center justify-center">{i + 1}</span>
          <span className="text-muted leading-relaxed pt-0.5">{s}</span>
        </li>
      ))}
    </ol>
  )
}

export default function ToolsPage() {
  const { lang } = useLang()
  const x = t[lang]
  const toolUrl = lang === 'en' ? `${TOOL_URL}?lang=en` : `${TOOL_URL}?lang=fr`
  useTitle(`${x.name} · ${x.title} · ${links.name}`)

  return (
    <div className={`${wrap} py-16 md:py-20 flex flex-col gap-16`}>
      <section className="grid lg:grid-cols-[1fr_1.15fr] gap-10 items-center">
        <div className="flex flex-col gap-5">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{x.eyebrow}</p>
          <h1 className="text-[38px] md:text-[50px] font-bold tracking-tight leading-[1.05]">{x.name}</h1>
          <p className="text-lg leading-relaxed text-muted">{x.lead}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href={toolUrl} className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-on-accent px-6 h-12 rounded-xl font-semibold no-underline">
              {x.open} →
            </a>
            <a href={ZIP_URL} download className="inline-flex items-center gap-2 border border-line bg-surface hover:bg-surface-2 text-ink px-6 h-12 rounded-xl font-semibold no-underline">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              {x.download}
            </a>
          </div>
          <p className="text-sm text-subtle flex gap-2 items-start">
            <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            {x.privacy}
          </p>
        </div>
        <a href={toolUrl} className="block rounded-2xl overflow-hidden border border-line bg-surface shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)]">
          <img src="/outils/apercu-powerdocu.jpg" alt={x.previewAlt} width={1440} height={900} className="w-full h-auto" loading="eager" />
        </a>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-[28px] md:text-[34px] font-bold tracking-tight">{x.featuresTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {x.features.map(([title, text]) => (
            <div key={title} className="bg-surface border border-line rounded-2xl p-6 flex flex-col gap-2">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-[28px] md:text-[34px] font-bold tracking-tight">{x.howTitle}</h2>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="min-w-0 bg-surface border border-line rounded-2xl p-7 flex flex-col gap-5">
            <h3 className="text-lg font-bold">{x.onlineTitle}</h3>
            <Steps items={x.online} />
            <a href={toolUrl} className="mt-auto font-semibold text-accent hover:text-accent-hover no-underline">{x.open} →</a>
          </div>
          <div className="min-w-0 bg-surface border border-line rounded-2xl p-7 flex flex-col gap-5">
            <h3 className="text-lg font-bold">{x.localTitle}</h3>
            <Steps items={x.local} />
            <div className="flex flex-col gap-2">
              <p className="text-sm text-subtle">{x.cli}</p>
              <pre className="bg-surface-2 border border-line rounded-xl px-4 py-3 text-[13px] overflow-x-auto"><code>python powerdocu_viewer.py "C:\Exports\Solution_MaSolution.zip" --open</code></pre>
            </div>
            <a href={ZIP_URL} download className="mt-auto font-semibold text-accent hover:text-accent-hover no-underline">{x.download} ↓</a>
          </div>
        </div>
        <div className="bg-accent-soft/60 border border-line rounded-2xl p-6 flex flex-col gap-2">
          <h3 className="font-bold">{x.notesTitle}</h3>
          <ul className="list-disc pl-5 text-muted leading-relaxed flex flex-col gap-1">
            {x.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      </section>

      <p className="text-sm text-subtle">
        {x.credit}{' '}
        <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover">PowerDocu</a> (modery).{' '}
        {x.contact}{' '}
        <a href={`mailto:${links.email}`} className="text-accent hover:text-accent-hover">{links.email}</a>
      </p>
    </div>
  )
}
