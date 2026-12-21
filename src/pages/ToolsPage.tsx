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
      "Génère la documentation technique d'une solution Power Platform directement depuis son export : applications, écrans et formules, flux et étapes, tables Dataverse, sources de données par catégorie et contrôle qualité. Export en Word, PDF ou HTML, pour toute la solution ou un seul élément.",
    open: "Ouvrir l'outil en ligne",
    download: 'Script pour les exports PowerDocu (ZIP)',
    privacy: "La solution est lue uniquement dans votre navigateur : rien n'est envoyé sur internet. Utilisable pour des solutions confidentielles.",
    previewAlt: "Aperçu de l'outil sur une solution de démonstration",
    featuresTitle: 'Ce que fait l’outil',
    features: [
      ['Directement depuis la solution', 'Déposez le ZIP exporté de Power Apps : pas de PowerDocu, rien à installer. Les exports PowerDocu restent acceptés.'],
      ['Applications documentées', 'Écrans dans l’ordre, arborescence des contrôles, formules modifiées, propriétés de l’application, composants et résultats du vérificateur.'],
      ['Flux détaillés', 'Déclencheur, enchaînement des étapes avec branches et boucles, connecteurs, paramètres, gestion des erreurs, flux enfants.'],
      ['Liens entre composants', 'Quelle application appelle quel flux, quelles tables sont utilisées où, quelles variables d’environnement et références de connexion.'],
      ['Contrôle qualité', 'Délégation, connexions sans référence, flux sans gestion des erreurs, adresses en dur, copies de test, dépendances manquantes.'],
      ['Export à la carte', 'Word, PDF ou site HTML hors ligne : toute la solution, une application, un flux ou une sélection par cases à cocher.'],
      ['Recherche partout', 'Dans l’arborescence, les titres, les formules et les étapes des flux, avec la touche /.'],
      ['Français / anglais', 'Interface et documentation générée dans les deux langues, en un clic.'],
    ],
    howTitle: 'Mode opératoire',
    onlineTitle: 'En ligne, à partir de la solution',
    online: [
      'Dans Power Apps › Solutions, sélectionnez la solution › Exporter (gérée ou non gérée).',
      'Ouvrez l’outil en ligne et déposez le ZIP obtenu, sans le décompresser.',
      'Naviguez : applications, écrans, flux, tables, sources de données, contrôle qualité.',
      'Cliquez sur l’icône de téléchargement ou « Exporter cette page » : choisissez Word, PDF ou HTML et cochez ce qu’il faut documenter.',
    ],
    localTitle: 'Vous utilisez déjà PowerDocu ?',
    local: [
      'Déposez directement le ZIP de l’export PowerDocu (format HTML) dans l’outil en ligne.',
      'Ou, sur Windows : installez Python 3.8 ou plus récent et téléchargez le script ci-dessus.',
      'Glissez le ZIP ou le dossier de l’export sur GenererViewer.bat.',
      'La documentation s’ouvre. Ensuite, double-cliquez sur viewer.html dans le dossier de l’export.',
    ],
    cli: 'En ligne de commande :',
    notesTitle: 'Bon à savoir',
    notes: [
      'PDF : la fenêtre d’impression s’ouvre, choisissez « Enregistrer au format PDF ». Word : le sommaire se complète avec les numéros de page à l’ouverture.',
      'Le site HTML hors ligne ne contient que les éléments cochés : pratique pour envoyer la documentation d’un seul flux.',
      'Le script PowerDocu modifie les pages en place et peut être relancé sans risque.',
    ],
    credit: 'Compatible avec les exports de',
    contact: 'Une question ou une idée d’amélioration ?',
  },
  en: {
    title: 'Tools',
    eyebrow: 'Free tool',
    name: 'PowerDocu Viewer',
    lead:
      'Generates the technical documentation of a Power Platform solution straight from its export: apps, screens and formulas, flows and steps, Dataverse tables, data sources by category and a quality check. Export to Word, PDF or HTML, for the whole solution or a single item.',
    open: 'Open the online tool',
    download: 'Script for PowerDocu exports (ZIP)',
    privacy: 'The solution is read only in your browser: nothing is uploaded. Safe for confidential solutions.',
    previewAlt: 'Preview of the tool on a demo solution',
    featuresTitle: 'What it does',
    features: [
      ['Straight from the solution', 'Drop the ZIP exported from Power Apps: no PowerDocu, nothing to install. PowerDocu exports are still accepted.'],
      ['Documented apps', 'Screens in order, control tree, changed formulas, app properties, components and App Checker results.'],
      ['Detailed flows', 'Trigger, step sequence with branches and loops, connectors, parameters, error handling, child flows.'],
      ['Links between components', 'Which app calls which flow, where each table is used, which environment variables and connection references.'],
      ['Quality check', 'Delegation, connections without a reference, flows without error handling, hard-coded addresses, test copies, missing dependencies.'],
      ['Export your way', 'Word, PDF or offline HTML site: the whole solution, one app, one flow or a selection with checkboxes.'],
      ['Search everywhere', 'Across the tree, headings, formulas and flow steps, with the / key.'],
      ['French / English', 'Interface and generated documentation in both languages, in one click.'],
    ],
    howTitle: 'How to use it',
    onlineTitle: 'Online, from the solution',
    online: [
      'In Power Apps › Solutions, select the solution › Export (managed or unmanaged).',
      'Open the online tool and drop the ZIP you get, without unzipping it.',
      'Browse: apps, screens, flows, tables, data sources, quality check.',
      'Click the download icon or “Export this page”: choose Word, PDF or HTML and tick what to document.',
    ],
    localTitle: 'Already using PowerDocu?',
    local: [
      'Drop the PowerDocu export ZIP (HTML format) straight into the online tool.',
      'Or, on Windows: install Python 3.8 or later and download the script above.',
      'Drag the export ZIP or folder onto GenererViewer.bat.',
      'The documentation opens. Afterwards, double-click viewer.html in the export folder.',
    ],
    cli: 'From the command line:',
    notesTitle: 'Good to know',
    notes: [
      'PDF: the print window opens, choose “Save as PDF”. Word: the table of contents gets its page numbers when the file opens.',
      'The offline HTML site only contains the ticked items: handy to send the documentation of a single flow.',
      'The PowerDocu script updates pages in place and is safe to rerun.',
    ],
    credit: 'Compatible with exports from',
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
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
