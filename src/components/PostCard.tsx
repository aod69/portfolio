import { Link } from 'react-router-dom'
import { TYPE_LABELS, TYPE_STYLES, type Post } from '../lib/posts'

const CTA: Record<Post['type'], string> = {
  application: "Voir l'application",
  astuce: "Lire l'astuce",
  tutoriel: 'Suivre le tutoriel',
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-sm transition-shadow">
      {post.cover && (
        <img src={post.cover} alt="" className="w-full aspect-video object-cover bg-slate-100" loading="lazy" />
      )}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <span className={`self-start text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${TYPE_STYLES[post.type]}`}>
          {TYPE_LABELS[post.type]}
          {post.tag ? ` · ${post.tag}` : ''}
        </span>
        <h3 className="text-xl font-bold leading-snug">
          <Link to={`/ressources/${post.slug}`} className="text-ink no-underline after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
        <span className="mt-auto pt-2 font-semibold text-accent group-hover:text-accent-dark" aria-hidden="true">
          {CTA[post.type]} →
        </span>
      </div>
    </article>
  )
}
