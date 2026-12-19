import { useSearchParams } from 'react-router-dom'
import Chips from '../components/Chips'
import PostCard from '../components/PostCard'
import { posts, tagOptions, typeOptions } from '../lib/posts'

export default function ResourcesPage() {
  const [params, setParams] = useSearchParams()
  const type = params.get('type') ?? 'tout'
  const tag = params.get('tech') ?? 'toutes'
  const query = params.get('q') ?? ''

  const q = query.trim().toLowerCase()
  const visible = posts.filter(
    (p) =>
      (type === 'tout' || p.type === type) &&
      (tag === 'toutes' || p.tag === tag) &&
      (!q || `${p.title} ${p.excerpt} ${p.tag}`.toLowerCase().includes(q)),
  )

  function update(key: 'type' | 'tech' | 'q', value: string, empty: string) {
    const next = new URLSearchParams(params)
    if (!value || value === empty) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  return (
    <>
      <section className="border-b border-line grid-bg">
        <div className="max-w-[1160px] mx-auto px-6 pt-16 pb-12 md:pt-20 flex flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">Ressources Power Platform</p>
          <h1 className="text-[38px] md:text-[52px] font-bold tracking-tight leading-[1.05]">Applications, astuces et tutoriels</h1>
          <p className="text-lg leading-relaxed text-muted max-w-[640px]">
            Mes applications de démonstration et les bonnes pratiques que j'applique au quotidien sur la Power Platform.
          </p>
          <p className="text-sm text-subtle">
            {posts.length} contenu{posts.length > 1 ? 's' : ''}
          </p>
        </div>
      </section>

      <div className="sticky top-[72px] z-30 bg-bg/90 backdrop-blur-md border-b border-line">
        <div className="max-w-[1160px] mx-auto px-6 py-4 flex flex-col gap-4">
          <label className="relative block">
            <span className="sr-only">Rechercher une ressource</span>
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-subtle" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => update('q', e.target.value, '')}
              placeholder="Rechercher (ex. Dataverse, délégation…)"
              className="w-full h-12 pl-11 pr-4 rounded-xl border border-line bg-surface text-ink placeholder:text-subtle focus:outline-2 focus:outline-accent"
            />
          </label>
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            <Chips label="Type" options={typeOptions(posts)} value={type} onChange={(v) => update('type', v, 'tout')} />
            <Chips label="Technologie" options={tagOptions(posts)} value={tag} onChange={(v) => update('tech', v, 'toutes')} />
          </div>
        </div>
      </div>

      <section className="max-w-[1160px] mx-auto px-6 py-12">
        {visible.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-6">
            {visible.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        ) : (
          <p className="text-muted bg-surface border border-dashed border-line rounded-2xl p-10 text-center">Aucun contenu ne correspond à ta recherche.</p>
        )}
      </section>
    </>
  )
}
