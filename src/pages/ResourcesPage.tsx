import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import PostCard from '../components/PostCard'
import TypeFilter, { type Filter } from '../components/TypeFilter'
import { posts } from '../lib/posts'

const VALID: Filter[] = ['tout', 'application', 'astuce', 'tutoriel']

export default function ResourcesPage() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('type') as Filter | null
  const filter: Filter = raw && VALID.includes(raw) ? raw : 'tout'
  const query = params.get('q') ?? ''

  const counts = useMemo(
    () => ({
      tout: posts.length,
      application: posts.filter((p) => p.type === 'application').length,
      astuce: posts.filter((p) => p.type === 'astuce').length,
      tutoriel: posts.filter((p) => p.type === 'tutoriel').length,
    }),
    [],
  )

  const q = query.trim().toLowerCase()
  const visible = posts.filter(
    (p) =>
      (filter === 'tout' || p.type === filter) &&
      (!q || `${p.title} ${p.excerpt} ${p.tag}`.toLowerCase().includes(q)),
  )

  function update(next: { type?: Filter; q?: string }) {
    const p = new URLSearchParams(params)
    const type = next.type ?? filter
    const text = next.q ?? query
    if (type === 'tout') p.delete('type')
    else p.set('type', type)
    if (text) p.set('q', text)
    else p.delete('q')
    setParams(p, { replace: true })
  }

  return (
    <div className="max-w-[1160px] mx-auto px-6 py-16 md:py-20 flex flex-col gap-8">
      <div className="flex flex-col gap-3 max-w-[720px]">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-accent">Ressources Power Platform</p>
        <h1 className="text-[36px] md:text-[48px] font-bold tracking-tight leading-tight">Applications, astuces et tutoriels</h1>
        <p className="text-lg leading-relaxed text-slate-600">Mes applications de démonstration et les bonnes pratiques que j'applique au quotidien.</p>
      </div>
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <TypeFilter value={filter} onChange={(type) => update({ type })} counts={counts} />
        <label className="flex-[0_1_320px] min-w-[220px]">
          <span className="sr-only">Rechercher une ressource</span>
          <input
            type="search"
            value={query}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Rechercher (ex. Dataverse)"
            className="w-full min-h-11 px-4 rounded-xl border border-slate-300 bg-white focus:outline-2 focus:outline-accent"
          />
        </label>
      </div>
      {visible.length > 0 ? (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          {visible.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      ) : (
        <p className="text-slate-600 bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">Aucun contenu ne correspond à ta recherche.</p>
      )}
    </div>
  )
}
