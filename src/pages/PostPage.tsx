import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatDate, getPost, readingTime, relatedPosts, TYPE_LABELS, TYPE_STYLES } from '../lib/posts'
import PostCard from '../components/PostCard'
import { profile } from '../content'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { slug = '' } = useParams()
  const post = getPost(slug)

  useEffect(() => {
    document.title = post ? `${post.title} — ${profile.name}` : `${profile.name} — Consultant Power Platform & IA`
    return () => {
      document.title = `${profile.name} — Consultant Power Platform & IA`
    }
  }, [post])

  if (!post) return <NotFoundPage />
  const related = relatedPosts(post)

  return (
    <article className="max-w-[760px] mx-auto px-6 py-14 md:py-20 flex flex-col gap-6">
      <Link to="/ressources" className="self-start text-[15px] font-semibold text-accent hover:text-accent-dark no-underline">
        ← Toutes les ressources
      </Link>
      <span className={`self-start text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${TYPE_STYLES[post.type]}`}>
        {TYPE_LABELS[post.type]}
        {post.tag ? ` · ${post.tag}` : ''}
      </span>
      <h1 className="text-[34px] md:text-[44px] font-bold tracking-tight leading-tight">{post.title}</h1>
      {post.excerpt && <p className="text-lg md:text-xl leading-relaxed text-slate-600">{post.excerpt}</p>}
      <p className="text-sm text-slate-500">
        {post.date ? `Publié le ${formatDate(post.date)} · ` : ''}
        {readingTime(post)} min de lecture
      </p>
      {post.cover && <img src={post.cover} alt="" className="w-full rounded-2xl border border-slate-200" />}
      <div className="prose prose-slate prose-lg max-w-none prose-headings:font-display prose-a:text-accent prose-code:before:content-none prose-code:after:content-none prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded">
        <Markdown remarkPlugins={[remarkGfm]}>{post.content}</Markdown>
      </div>
      {post.demo && (
        <a href={post.demo} target="_blank" rel="noopener noreferrer" className="self-start bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-semibold no-underline">
          Voir la démo →
        </a>
      )}
      <div className="mt-8 border-t border-slate-200 pt-8 flex flex-wrap gap-4 items-center justify-between">
        <p className="text-slate-600">Un projet Power Platform à mener ?</p>
        <Link to="/#contact" className="font-semibold text-accent hover:text-accent-dark no-underline">
          Me contacter →
        </Link>
      </div>
      {related.length > 0 && (
        <aside className="mt-8 flex flex-col gap-5" aria-label="À lire aussi">
          <h2 className="text-2xl font-bold">À lire aussi</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </aside>
      )}
    </article>
  )
}
