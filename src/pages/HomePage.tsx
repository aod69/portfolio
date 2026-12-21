import { useState } from 'react'
import { Link } from 'react-router-dom'
import Chips from '../components/Chips'
import PostCard from '../components/PostCard'
import { certifications, links, testimonials } from '../content'
import { useLang, useTitle } from '../lib/i18n'
import { getPosts, typeOptions } from '../lib/posts'

const wrap = 'max-w-[1160px] mx-auto px-6'
const h2 = 'text-[32px] md:text-[42px] font-bold tracking-tight leading-[1.1]'

/** Repère de section numéroté : « 01 — Expertise ». */
function Eyebrow({ n, children }: { n: string; children: string }) {
  return (
    <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
      <span className="font-display">{n}</span>
      <span className="w-8 h-px bg-accent/60" aria-hidden="true" />
      {children}
    </p>
  )
}

function Tag({ children }: { children: string }) {
  return <span className="text-[13px] font-medium px-3 py-1.5 rounded-full bg-surface-2 text-muted border border-line">{children}</span>
}

export default function HomePage() {
  const { lang, c } = useLang()
  useTitle()
  const s = c.sections
  const posts = getPosts(lang)
  const [filter, setFilter] = useState('tout')
  const visible = (filter === 'tout' ? posts : posts.filter((p) => p.type === filter)).slice(0, 6)
  const cv = lang === 'en' && links.cvUrlEn ? links.cvUrlEn : links.cvUrl

  return (
    <>
      {/* Accueil */}
      <section className="border-b border-line">
        <div className={`${wrap} pt-16 md:pt-24 pb-16 md:pb-20 flex flex-wrap gap-12 items-center`}>
          <div className="flex-[999_1_540px] min-w-0 flex flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{c.profile.role}</p>
            <h1 className="text-[40px] sm:text-[52px] md:text-[62px] leading-[1.04] font-bold tracking-tight">
              {c.profile.headlineStart} <span className="text-accent">{c.profile.headlineAccent}</span>
            </h1>
            <p className="text-lg md:text-[19px] leading-relaxed text-muted max-w-[620px]">{c.profile.intro}</p>
            <div className="flex flex-wrap gap-3 mt-2">
              <a href="#realisations" className="bg-accent hover:bg-accent-hover text-on-accent px-6 h-12 inline-flex items-center rounded-xl font-semibold no-underline">
                {c.ui.seeWork}
              </a>
              <Link to="/ressources/" className="bg-surface text-ink border border-line hover:border-subtle px-6 h-12 inline-flex items-center rounded-xl font-semibold no-underline">
                {c.ui.readTips}
              </Link>
            </div>
          </div>

          <aside className="flex-[1_1_320px] max-w-[400px] w-full bg-surface border border-line rounded-3xl p-6 flex flex-col gap-5 shadow-sm" aria-label={c.ui.inBrief}>
            <div className="flex items-center gap-4">
              {links.photoUrl ? (
                <img src={links.photoUrl} alt={`${c.ui.portraitOf} ${links.name}`} className="w-16 h-16 rounded-2xl object-cover" />
              ) : (
                <span className="w-16 h-16 rounded-2xl bg-accent text-on-accent font-display font-bold text-xl flex items-center justify-center" aria-hidden="true">
                  ED
                </span>
              )}
              <div>
                <div className="font-display font-bold text-lg">{links.name}</div>
                <div className="text-sm text-muted">{c.profile.location}</div>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 m-0">
              {c.keyFigures.map((f) => (
                <div key={f.value} className="bg-surface-2 rounded-2xl p-4 flex flex-col-reverse justify-end gap-1">
                  <dt className="text-[13px] leading-snug text-muted">{f.label}</dt>
                  <dd className="m-0 font-display text-[26px] font-bold text-ink whitespace-nowrap">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* 01 Expertise */}
      <section id="expertise" className={`${wrap} pt-24 pb-6 flex flex-col gap-10 scroll-mt-28`}>
        <div className="flex flex-col gap-4 max-w-[760px]">
          <Eyebrow n="01">{s.expertise.eyebrow}</Eyebrow>
          <h2 className={h2}>{s.expertise.title}</h2>
          <p className="text-lg leading-relaxed text-muted">{s.expertise.text}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
          {c.expertise.map((e) => (
            <div key={e.title} className="bg-surface border border-line rounded-2xl p-7 flex flex-col gap-2.5 hover:border-accent/50 transition-colors">
              <h3 className="text-[21px] font-bold">{e.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{e.text}</p>
            </div>
          ))}
        </div>
        <div className="bg-accent-soft border border-line rounded-2xl p-7 flex flex-wrap gap-x-10 gap-y-4">
          {c.transverse.map((t) => (
            <div key={t.title} className="flex-[1_1_240px]">
              <div className="font-semibold text-accent-ink">{t.title}</div>
              <div className="text-[15px] leading-relaxed text-muted mt-1">{t.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 Méthode */}
      <section id="methode" className={`${wrap} pt-20 pb-6 flex flex-col gap-8 scroll-mt-28`}>
        <div className="flex flex-col gap-4 max-w-[720px]">
          <Eyebrow n="02">{s.method.eyebrow}</Eyebrow>
          <h2 className={h2}>{s.method.title}</h2>
        </div>
        <ol className="list-none m-0 p-0 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
          {c.method.map((m) => (
            <li key={m.step} className="bg-surface border border-line rounded-2xl p-6 flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-accent">{m.step}</span>
              <h3 className="text-lg font-bold">{m.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 03 Réalisations */}
      <section id="realisations" className={`${wrap} pt-20 pb-12 flex flex-col gap-10 scroll-mt-28`}>
        <div className="flex flex-col gap-4 max-w-[720px]">
          <Eyebrow n="03">{s.work.eyebrow}</Eyebrow>
          <h2 className={h2}>{s.work.title}</h2>
          <p className="text-lg leading-relaxed text-muted">{s.work.text}</p>
        </div>
        <article className="bg-surface border border-line rounded-3xl p-7 md:p-10 flex flex-wrap gap-10">
          <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-5">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">{c.featured.context}</p>
            <h3 className="text-[26px] md:text-[30px] font-bold leading-tight">{c.featured.title}</h3>
            <dl className="flex flex-col gap-4 m-0">
              {c.featured.caseStudy.map((cs) => (
                <div key={cs.label} className="grid grid-cols-[minmax(0,96px)_1fr] gap-4 items-baseline">
                  <dt className="text-xs font-semibold text-subtle uppercase tracking-[0.12em]">{cs.label}</dt>
                  <dd className="m-0 text-base leading-relaxed text-muted">{cs.text}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2">{c.featured.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            {c.featured.link && (
              <Link to={c.featured.link} className="self-start font-semibold text-accent hover:text-accent-hover no-underline">
                {c.ui.seeCase}
              </Link>
            )}
          </div>
          <div className="flex-[1_1_340px] grid grid-cols-2 gap-3 content-start">
            {c.featured.stats.map((st) => (
              <div key={st.label} className="bg-surface-2 rounded-2xl p-5">
                <div className="font-display text-[26px] font-bold whitespace-nowrap">{st.value}</div>
                <div className="text-sm text-muted leading-snug">{st.label}</div>
              </div>
            ))}
          </div>
        </article>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          {c.projects.map((p) => (
            <article key={p.title} className="bg-surface border border-line rounded-2xl p-8 flex flex-col gap-3.5">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-accent">{p.context}</p>
              <h3 className="text-2xl font-bold leading-tight">{p.title}</h3>
              <p className="text-base leading-relaxed text-muted">{p.text}</p>
              <div className="flex flex-wrap gap-2 mt-auto pt-1">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              {p.link && (
                <Link to={p.link} className="self-start font-semibold text-accent hover:text-accent-hover no-underline">
                  {c.ui.seeCase}
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Projets personnels */}
      <section className={`${wrap} pt-12 pb-24 flex flex-col gap-8`}>
        <div className="flex flex-col gap-3 max-w-[720px]">
          <h2 className="text-[28px] md:text-[32px] font-bold">{s.side.title}</h2>
          <p className="text-lg leading-relaxed text-muted">{s.side.text}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-6">
          {c.sideProjects.map((p) => (
            <article key={p.title} className="bg-surface border border-line rounded-2xl overflow-hidden flex flex-col">
              {p.imageUrl && <img src={p.imageUrl} alt={`${c.ui.screenshotOf} ${p.title}`} className="w-full aspect-video object-cover" loading="lazy" />}
              <div className="p-8 flex flex-col gap-3.5 flex-1">
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="text-base leading-relaxed text-muted">{p.text}</p>
                <div className="flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                {p.url && (
                  <a href={p.url} {...(p.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="mt-auto pt-2 font-semibold text-accent hover:text-accent-hover no-underline">
                    {p.urlLabel} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Invitation : outil de documentation */}
      <section aria-labelledby="doc-cta" className={`${wrap} pb-16`}>
        <div className="rounded-3xl bg-band text-band-ink p-8 md:p-12 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-band-muted">{lang === 'en' ? 'Free tool for consultants and developers' : 'Outil gratuit pour consultants et développeurs'}</p>
            <h2 id="doc-cta" className="text-[28px] md:text-[36px] font-bold tracking-tight leading-[1.15]">
              {lang === 'en' ? 'Document your Power Platform solution in minutes' : 'Documentez votre solution Power Platform en quelques minutes'}
            </h2>
            <p className="text-lg leading-relaxed text-band-muted">
              {lang === 'en'
                ? 'Drop the solution export: apps, flows, Dataverse tables, diagrams and quality check. Export to Word, PDF or HTML, for the whole solution or a single flow. Nothing is uploaded.'
                : 'Déposez l’export de la solution : applications, flux, tables Dataverse, diagrammes et contrôle qualité. Export Word, PDF ou HTML, pour toute la solution ou un seul flux. Rien n’est envoyé sur internet.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href={lang === 'en' ? '/outils/powerdocu/?lang=en' : '/outils/powerdocu/?lang=fr'} className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-on-accent px-6 h-12 rounded-xl font-semibold no-underline">
                {lang === 'en' ? 'Document my solution' : 'Documenter ma solution'} →
              </a>
              <Link to="/ressources/documenter-solution-power-platform/" className="inline-flex items-center px-6 h-12 rounded-xl font-semibold no-underline border border-white/20 text-band-ink hover:bg-white/10">
                {lang === 'en' ? 'How it works' : 'Comment ça marche'}
              </Link>
            </div>
          </div>
          <a href={lang === 'en' ? '/outils/powerdocu/?lang=en' : '/outils/powerdocu/?lang=fr'} className="block rounded-2xl overflow-hidden border border-white/10" aria-label={lang === 'en' ? 'Open PowerDocu Viewer' : 'Ouvrir PowerDocu Viewer'}>
            <img src="/outils/apercu-powerdocu.jpg" alt="" width={1440} height={900} loading="lazy" className="w-full h-auto" />
          </a>
        </div>
      </section>

      {/* 04 Ressources */}
      <section id="ressources" className="bg-surface-2/60 border-y border-line scroll-mt-28">
        <div className={`${wrap} py-24 flex flex-col gap-10`}>
          <div className="flex flex-wrap gap-x-10 gap-y-6 items-end justify-between">
            <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-4 max-w-[720px]">
              <Eyebrow n="04">{s.resources.eyebrow}</Eyebrow>
              <h2 className={h2}>{s.resources.title}</h2>
              <p className="text-lg leading-relaxed text-muted">{s.resources.text}</p>
            </div>
            <Chips label={c.ui.type} options={typeOptions(posts, c)} value={filter} onChange={setFilter} />
          </div>
          {visible.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-6">
              {visible.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          ) : (
            <p className="text-muted bg-surface border border-dashed border-line rounded-2xl p-8 text-center">{c.ui.emptyCategory}</p>
          )}
          <Link to="/ressources/" className="self-start inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover no-underline">
            {c.ui.allResources} →
          </Link>
        </div>
      </section>

      {/* 05 Compétences */}
      <section id="competences" className={`${wrap} py-24 flex flex-col gap-10 scroll-mt-28`}>
        <div className="flex flex-col gap-4">
          <Eyebrow n="05">{s.skills.eyebrow}</Eyebrow>
          <h2 className={h2}>{s.skills.title}</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-5">
          {c.skills.map((sk) => (
            <div key={sk.title} className="bg-surface border border-line rounded-2xl p-6 flex flex-col gap-2.5">
              <h3 className="text-[19px] font-semibold">{sk.title}</h3>
              <p className="text-[15px] leading-[1.7] text-muted">{sk.text}</p>
            </div>
          ))}
        </div>
        <div className="pt-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-[720px]">
            <h3 className="text-[26px] font-bold">{s.skills.pmTitle}</h3>
            <p className="text-base leading-relaxed text-muted">{s.skills.pmText}</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            {c.projectManagement.map((p) => (
              <div key={p.title} className="bg-surface border border-line rounded-2xl p-6 flex flex-col gap-2">
                <div className="font-semibold text-[17px]">{p.title}</div>
                <div className="text-[15px] leading-relaxed text-muted">{p.text}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">{c.softSkills.map((x) => <Tag key={x}>{x}</Tag>)}</div>
        </div>
      </section>

      {/* Certifications (affichée seulement si la liste est remplie) */}
      {certifications.length > 0 && (
        <section id="certifications" className={`${wrap} pb-24 flex flex-col gap-8 scroll-mt-28`}>
          <h2 className="text-[28px] md:text-[32px] font-bold">{s.certifications.title}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            {certifications.map((ce) => {
              const inner = (
                <>
                  <span className="font-display text-2xl font-bold text-accent">{ce.code}</span>
                  <span className="text-[15px] font-medium leading-snug text-ink">{ce.title}</span>
                  <span className="text-sm text-subtle">{c.ui.microsoft} · {ce.year}</span>
                </>
              )
              const cls = 'bg-surface border border-line rounded-2xl p-6 flex flex-col gap-1.5 no-underline'
              return ce.url ? (
                <a key={ce.code} href={ce.url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-accent/60`}>
                  {inner}
                </a>
              ) : (
                <div key={ce.code} className={cls}>{inner}</div>
              )
            })}
          </div>
        </section>
      )}

      {/* 06 Parcours */}
      <section id="parcours" className="border-t border-line scroll-mt-28">
        <div className={`${wrap} pt-24 pb-12 flex flex-col gap-10`}>
          <div className="flex flex-col gap-4">
            <Eyebrow n="06">{s.timeline.eyebrow}</Eyebrow>
            <h2 className={h2}>{s.timeline.title}</h2>
          </div>
          <ol className="flex flex-col list-none p-0 m-0 border-l border-line ml-1.5">
            {c.timeline.map((t, i) => (
              <li key={t.date} className="relative pl-8 pb-10 last:pb-0">
                <span className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 ${i === 0 ? 'bg-accent border-accent' : 'bg-bg border-subtle'}`} aria-hidden="true" />
                <div className="text-sm font-semibold text-accent">{t.date}</div>
                <div className="text-[20px] font-semibold mt-1">{t.title}</div>
                <div className="text-[15px] text-muted mt-1">{t.org}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* En ce moment */}
      <section className={`${wrap} pb-24`}>
        <div className="bg-surface border border-line rounded-2xl p-7 md:p-8 flex flex-wrap gap-x-10 gap-y-4">
          <h2 className="flex-[0_0_200px] text-xl font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {s.now.title}
          </h2>
          <ul className="flex-[1_1_400px] m-0 p-0 list-none flex flex-col gap-3">
            {c.now.map((n) => (
              <li key={n} className="flex gap-3 text-base leading-relaxed text-muted">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recommandations (affichée seulement si la liste est remplie) */}
      {testimonials.length > 0 && (
        <section id="recommandations" className="border-t border-line">
          <div className={`${wrap} py-24 flex flex-col gap-10`}>
            <h2 className={h2}>{s.testimonials.title}</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
              {testimonials.map((t) => (
                <figure key={t.author} className="m-0 bg-surface border border-line rounded-2xl p-7 flex flex-col gap-4">
                  <blockquote className="m-0 text-base leading-relaxed text-muted">« {t.quote} »</blockquote>
                  <figcaption className="mt-auto">
                    <div className="font-semibold">{t.author}</div>
                    <div className="text-sm text-subtle">{t.role}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact */}
      <section id="contact" className="bg-band text-band-ink scroll-mt-28">
        <div className={`${wrap} py-24 flex flex-wrap gap-10 items-end justify-between`}>
          <div className="flex-[999_1_520px] min-w-0 flex flex-col gap-5">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-band-muted">{s.contact.eyebrow}</p>
            <h2 className="text-[36px] md:text-[52px] font-bold tracking-tight leading-[1.05]">{s.contact.title}</h2>
            <p className="text-lg leading-relaxed text-band-muted max-w-[600px]">{s.contact.text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${links.email}`} className="bg-white text-[#0c111d] hover:bg-slate-200 px-6 h-12 inline-flex items-center rounded-xl font-semibold no-underline">
              {c.ui.write}
            </a>
            {links.linkedin && (
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-band-ink border border-white/25 hover:border-white/60 px-6 h-12 inline-flex items-center rounded-xl font-semibold no-underline">
                LinkedIn
              </a>
            )}
            {cv && (
              <a href={cv} download className="text-band-ink border border-white/25 hover:border-white/60 px-6 h-12 inline-flex items-center rounded-xl font-semibold no-underline">
                {c.ui.downloadCv}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
