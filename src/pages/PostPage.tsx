import { Link, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import PostCard from '../components/PostCard'
import PostCover from '../components/PostCover'
import { formatDate, getPost, readingTime, relatedPosts, TYPE_STYLES } from '../lib/posts'
import { links } from '../content'
import { useLang, useTitle } from '../lib/i18n'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { slug = '' } = useParams()
  const { lang, c } = useLang()
  const post = getPost(lang, slug)

  useTitle(post ? `${post.title} — ${links.name}` : undefined)

  if (!post) return <NotFoundPage />
  const related = relatedPosts(lang, post)

  return (
    <article className="max-w-[780px] mx-auto px-6 py-12 md:py-16 flex flex-col gap-6">
      <Link to="/ressources/" className="self-start text-[15px] font-semibold text-accent hover:text-accent-hover no-underline">
        {c.ui.back}
      </Link>
      <div className="flex flex-wrap gap-2">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${TYPE_STYLES[post.type]}`}>{c.ui.types[post.type]}</span>
        {post.tag && <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface-2 text-muted">{post.tag}</span>}
      </div>
      <h1 className="text-[34px] md:text-[46px] font-bold tracking-tight leading-[1.1]">{post.title}</h1>
      {post.excerpt && <p className="text-lg md:text-xl leading-relaxed text-muted">{post.excerpt}</p>}
      <p className="text-sm text-subtle flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>{links.name}</span>
        {post.date && (
          <>
            <span aria-hidden="true">·</span>
            <span>{formatDate(post.date, lang)}</span>
          </>
        )}
        <span aria-hidden="true">·</span>
        <span>{c.ui.readingTime(readingTime(post))}</span>
      </p>
      {!post.translated && (
        <p className="text-sm text-muted bg-surface-2 border border-line rounded-xl px-4 py-3">{c.ui.translationMissing}</p>
      )}
      <div className="rounded-2xl overflow-hidden border border-line">
        <PostCover post={post} size="hero" />
      </div>
      <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-display prose-headings:text-ink prose-p:text-muted prose-li:text-muted prose-strong:text-ink prose-a:text-accent prose-code:text-ink prose-code:before:content-none prose-code:after:content-none prose-code:bg-surface-2 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-medium prose-pre:bg-surface-2 prose-pre:text-ink prose-pre:border prose-pre:border-line prose-blockquote:not-italic prose-blockquote:font-normal prose-blockquote:text-subtle prose-blockquote:border-accent [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none prose-th:text-ink prose-td:text-muted">
        <div lang={post.translated ? lang : 'fr'}>
          <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
        </div>
      </div>
      {post.demo && (
        <a href={post.demo} target="_blank" rel="noopener noreferrer" className="self-start bg-accent hover:bg-accent-hover text-on-accent px-6 py-3.5 rounded-xl font-semibold no-underline">
          {c.ui.demo}
        </a>
      )}
      <div className="mt-6 bg-surface border border-line rounded-2xl p-6 flex flex-wrap gap-4 items-center justify-between">
        <p className="text-ink font-medium">{c.ui.ctaQuestion}</p>
        <Link to="/#contact" className="bg-accent hover:bg-accent-hover text-on-accent px-5 py-3 rounded-xl font-semibold no-underline">
          {c.ui.contactMe}
        </Link>
      </div>
      {related.length > 0 && (
        <aside className="mt-8 flex flex-col gap-5" aria-label={c.ui.related}>
          <h2 className="text-2xl font-bold">{c.ui.related}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
            {related.map((p) => <PostCard key={p.slug} post={p} compact />)}
          </div>
        </aside>
      )}
    </article>
  )
}
