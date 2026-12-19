import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import TypeFilter, { type Filter } from '../components/TypeFilter'
import { posts } from '../lib/posts'
import {
  certifications,
  expertise,
  method,
  now,
  testimonials,
  featured,
  keyFigures,
  profile,
  projectManagement,
  projects,
  sideProjects,
  skills,
  softSkills,
  timeline,
  transverse,
} from '../content'

const wrap = 'max-w-[1160px] mx-auto px-6'
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.08em] text-accent'
const h2 = 'text-[32px] md:text-[40px] font-bold tracking-tight leading-tight'

function Tag({ children, tone = 'blue' }: { children: string; tone?: 'blue' | 'teal' }) {
  const cls = tone === 'blue' ? 'bg-blue-50 text-blue-900' : 'bg-teal-50 text-teal-800'
  return <span className={`text-[13px] font-medium px-3 py-1.5 rounded-full ${cls}`}>{children}</span>
}

export default function HomePage() {
  const [filter, setFilter] = useState<Filter>('tout')
  const counts = useMemo(
    () => ({
      tout: posts.length,
      application: posts.filter((p) => p.type === 'application').length,
      astuce: posts.filter((p) => p.type === 'astuce').length,
      tutoriel: posts.filter((p) => p.type === 'tutoriel').length,
    }),
    [],
  )
  const visible = (filter === 'tout' ? posts : posts.filter((p) => p.type === filter)).slice(0, 6)

  return (
    <>
      {/* Hero */}
      <section className={`${wrap} pt-16 md:pt-22 pb-16 md:pb-18 flex flex-wrap gap-12 items-center`}>
        <div className="flex-[999_1_560px] min-w-0 flex flex-col gap-6">
          {profile.availability && (
            <p className="self-start inline-flex items-center gap-2 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
              {profile.availability}
            </p>
          )}
          <p className={eyebrow}>{profile.role}</p>
          <h1 className="text-[38px] sm:text-[48px] md:text-[56px] leading-[1.08] font-bold tracking-tight">{profile.headline}</h1>
          <p className="text-lg md:text-[19px] leading-relaxed text-slate-600 max-w-[640px]">{profile.intro}</p>
          <div className="flex flex-wrap gap-3 mt-2">
            <a href="#realisations" className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-semibold no-underline">
              Voir mes réalisations
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="bg-white text-ink border border-slate-300 hover:border-slate-500 px-6 py-3.5 rounded-xl font-semibold no-underline">
                Télécharger mon CV
              </a>
            )}
          </div>
          <p className="text-[15px] text-slate-600">{profile.location}</p>
        </div>
        {profile.photoUrl ? (
          <img src={profile.photoUrl} alt={`Portrait de ${profile.name}`} className="flex-[1_1_300px] max-w-[360px] aspect-[4/5] object-cover rounded-[20px]" />
        ) : (
          <div className="hidden sm:flex flex-[1_1_300px] max-w-[360px] aspect-[4/5] rounded-[20px] bg-ink items-center justify-center" aria-hidden="true">
            <span className="font-display text-white text-7xl font-bold">ED</span>
          </div>
        )}
      </section>

      {/* Chiffres clés */}
      <section className="bg-ink text-white" aria-label="Chiffres clés">
        <div className={`${wrap} py-14 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-8`}>
          {keyFigures.map((f) => (
            <div key={f.value} className="flex flex-col gap-1.5">
              <div className="font-display text-[40px] md:text-[44px] font-bold">{f.value}</div>
              <div className="text-[15px] text-slate-300 leading-normal">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className={`${wrap} pt-24 pb-6 flex flex-col gap-10 scroll-mt-20`}>
        <div className="flex flex-col gap-3 max-w-[760px]">
          <p className={eyebrow}>Expérience Power Platform</p>
          <h2 className={h2}>Toute la Power Platform, au service des métiers</h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Je couvre le cycle complet d'une solution : recueil du besoin, architecture sur Dataverse, développement, déploiement maîtrisé et accompagnement des utilisateurs.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
          {expertise.map((e) => (
            <div key={e.title} className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col gap-2.5">
              <h3 className="text-[21px] font-bold">{e.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{e.text}</p>
            </div>
          ))}
        </div>
        <div className="bg-blue-50 rounded-2xl p-7 flex flex-wrap gap-x-10 gap-y-4">
          {transverse.map((t) => (
            <div key={t.title} className="flex-[1_1_240px]">
              <div className="font-semibold">{t.title}</div>
              <div className="text-[15px] leading-relaxed text-slate-700 mt-1">{t.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Méthode */}
      <section id="methode" className={`${wrap} pt-18 pb-6 flex flex-col gap-8 scroll-mt-20`}>
        <div className="flex flex-col gap-3 max-w-[720px]">
          <p className={eyebrow}>Ma méthode</p>
          <h2 className={h2}>Du besoin métier à l'adoption</h2>
        </div>
        <ol className="list-none m-0 p-0 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
          {method.map((m) => (
            <li key={m.step} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-accent">{m.step}</span>
              <h3 className="text-lg font-bold">{m.title}</h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Réalisations */}
      <section id="realisations" className={`${wrap} pt-18 pb-12 flex flex-col gap-10 scroll-mt-20`}>
        <div className="flex flex-col gap-3 max-w-[720px]">
          <h2 className={h2}>Réalisations</h2>
          <p className="text-lg leading-relaxed text-slate-600">Des solutions en production, mesurées par ce qu'elles changent au quotidien pour les équipes métiers.</p>
        </div>
        <article className="bg-white border border-slate-200 rounded-[20px] p-7 md:p-10 flex flex-wrap gap-10">
          <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-4">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">{featured.context}</p>
            <h3 className="text-[26px] md:text-[28px] font-bold">{featured.title}</h3>
            <dl className="flex flex-col gap-3 m-0">
              {featured.caseStudy.map((c) => (
                <div key={c.label} className="grid grid-cols-[100px_1fr] gap-4 items-baseline">
                  <dt className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{c.label}</dt>
                  <dd className="m-0 text-base leading-relaxed text-slate-700">{c.text}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2">{featured.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
          <div className="flex-[1_1_340px] grid grid-cols-2 gap-4 content-start">
            {featured.stats.map((s) => (
              <div key={s.label} className="bg-slate-100 rounded-2xl p-5">
                <div className="font-display text-[24px] md:text-[26px] font-bold whitespace-nowrap">{s.value}</div>
                <div className="text-sm text-slate-600 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </article>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          {projects.map((p) => (
            <article key={p.title} className="bg-white border border-slate-200 rounded-[20px] p-8 flex flex-col gap-3.5">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">{p.context}</p>
              <h3 className="text-2xl font-bold">{p.title}</h3>
              <p className="text-base leading-relaxed text-slate-700">{p.text}</p>
              <div className="flex flex-wrap gap-2 mt-auto pt-1">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            </article>
          ))}
        </div>
      </section>

      {/* Projets personnels */}
      <section className={`${wrap} pt-12 pb-24 flex flex-col gap-8`}>
        <div className="flex flex-col gap-3 max-w-[720px]">
          <h2 className="text-[28px] md:text-[32px] font-bold">Projets personnels</h2>
          <p className="text-lg leading-relaxed text-slate-600">En dehors de mes missions, je conçois et fais tourner des applications SaaS complètes, du code au déploiement.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-6">
          {sideProjects.map((p) => (
            <article key={p.title} className="bg-white border border-slate-200 rounded-[20px] overflow-hidden flex flex-col">
              {p.imageUrl && <img src={p.imageUrl} alt={`Capture d'écran de ${p.title}`} className="w-full aspect-video object-cover" loading="lazy" />}
              <div className="p-8 flex flex-col gap-3.5">
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="text-base leading-relaxed text-slate-700">{p.text}</p>
                <div className="flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t} tone="teal">{t}</Tag>)}</div>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:text-accent-dark no-underline">
                    {p.urlLabel} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ressources */}
      <section id="ressources" className="bg-slate-100 border-t border-slate-200 scroll-mt-20">
        <div className={`${wrap} py-24 flex flex-col gap-10`}>
          <div className="flex flex-wrap gap-x-10 gap-y-4 items-end justify-between">
            <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-3 max-w-[720px]">
              <p className={eyebrow}>Ressources Power Platform</p>
              <h2 className={h2}>Applications, astuces et retours d'expérience</h2>
              <p className="text-lg leading-relaxed text-slate-600">
                Je partage ici mes applications de démonstration et les bonnes pratiques que j'applique au quotidien sur la Power Platform.
              </p>
            </div>
            <TypeFilter value={filter} onChange={setFilter} counts={counts} />
          </div>
          {visible.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
              {visible.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          ) : (
            <p className="text-slate-600 bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">Aucun contenu dans cette catégorie pour le moment.</p>
          )}
          {posts.length > 6 && (
            <Link to="/ressources" className="self-start font-semibold text-accent hover:text-accent-dark no-underline">
              Voir toutes les ressources ({posts.length}) →
            </Link>
          )}
        </div>
      </section>

      {/* Compétences */}
      <section id="competences" className="bg-white border-y border-slate-200 scroll-mt-20">
        <div className={`${wrap} py-24 flex flex-col gap-10`}>
          <h2 className={h2}>Compétences</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-8">
            {skills.map((s) => (
              <div key={s.title} className="flex flex-col gap-2.5">
                <h3 className="text-[19px] font-semibold">{s.title}</h3>
                <p className="text-[15px] leading-[1.7] text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 pt-10 flex flex-col gap-6">
            <div className="flex flex-col gap-2 max-w-[720px]">
              <h3 className="text-[26px] font-bold">Profil chef de projet</h3>
              <p className="text-base leading-relaxed text-slate-600">
                Au-delà du développement, je fais le lien entre les métiers, les équipes techniques et les prestataires pour amener chaque solution jusqu'à son adoption.
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
              {projectManagement.map((p) => (
                <div key={p.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col gap-2">
                  <div className="font-semibold text-[17px]">{p.title}</div>
                  <div className="text-[15px] leading-relaxed text-slate-600">{p.text}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">{softSkills.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </div>
        </div>
      </section>

      {/* Certifications (affichée seulement si la liste est remplie) */}
      {certifications.length > 0 && (
        <section id="certifications" className={`${wrap} pt-24 flex flex-col gap-8 scroll-mt-20`}>
          <h2 className={h2}>Certifications</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            {certifications.map((c) => {
              const inner = (
                <>
                  <span className="font-display text-2xl font-bold text-accent">{c.code}</span>
                  <span className="text-[15px] font-medium leading-snug">{c.title}</span>
                  <span className="text-sm text-slate-500">Microsoft · {c.year}</span>
                </>
              )
              const cls = 'bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-1.5 text-ink no-underline'
              return c.url ? (
                <a key={c.code} href={c.url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-slate-400`}>
                  {inner}
                </a>
              ) : (
                <div key={c.code} className={cls}>{inner}</div>
              )
            })}
          </div>
        </section>
      )}

      {/* Parcours */}
      <section id="parcours" className={`${wrap} pt-24 pb-12 flex flex-col gap-10 scroll-mt-20`}>
        <h2 className={h2}>Parcours</h2>
        <ol className="flex flex-col list-none p-0 m-0">
          {timeline.map((t, i) => (
            <li key={t.date} className={`flex flex-wrap gap-x-8 gap-y-2 py-6 border-t border-slate-200 ${i === timeline.length - 1 ? 'border-b' : ''}`}>
              <div className="flex-[0_0_200px] text-[15px] font-semibold text-accent">{t.date}</div>
              <div className="flex-[1_1_400px]">
                <div className="text-[19px] font-semibold">{t.title}</div>
                <div className="text-[15px] text-slate-600 mt-1">{t.org}</div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* En ce moment */}
      <section className={`${wrap} pb-24`}>
        <div className="bg-white border border-slate-200 rounded-2xl p-7 md:p-8 flex flex-wrap gap-x-10 gap-y-4">
          <h2 className="flex-[0_0_200px] text-xl font-bold">En ce moment</h2>
          <ul className="flex-[1_1_400px] m-0 p-0 list-none flex flex-col gap-3">
            {now.map((n) => (
              <li key={n} className="flex gap-3 text-base leading-relaxed text-slate-700">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recommandations (affichée seulement si la liste est remplie) */}
      {testimonials.length > 0 && (
        <section id="recommandations" className="bg-white border-t border-slate-200">
          <div className={`${wrap} py-24 flex flex-col gap-10`}>
            <h2 className={h2}>Ils ont travaillé avec moi</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
              {testimonials.map((t) => (
                <figure key={t.author} className="m-0 bg-slate-50 border border-slate-200 rounded-2xl p-7 flex flex-col gap-4">
                  <blockquote className="m-0 text-base leading-relaxed text-slate-700">« {t.quote} »</blockquote>
                  <figcaption className="mt-auto">
                    <div className="font-semibold">{t.author}</div>
                    <div className="text-sm text-slate-500">{t.role}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="bg-ink text-white border-b border-slate-800 scroll-mt-20">
        <div className={`${wrap} py-22 flex flex-col gap-5 items-start`}>
          <h2 className={h2}>Travaillons ensemble</h2>
          <p className="text-lg leading-relaxed text-slate-300 max-w-[640px]">
            Je recherche un CDI de consultant ou tech lead Power Platform. Disponible pour échanger sur vos projets de digitalisation.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <a href={`mailto:${profile.email}`} className="bg-white text-ink hover:bg-slate-200 px-6 py-3.5 rounded-xl font-semibold no-underline">
              {profile.email}
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-white border border-slate-600 hover:border-slate-300 px-6 py-3.5 rounded-xl font-semibold no-underline">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
