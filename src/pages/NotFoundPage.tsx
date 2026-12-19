import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="max-w-[760px] mx-auto px-6 py-24 flex flex-col gap-5 items-start">
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-accent">Erreur 404</p>
      <h1 className="text-[36px] md:text-[44px] font-bold tracking-tight">Cette page n'existe pas</h1>
      <p className="text-lg text-slate-600">Le lien est peut-être ancien, ou le contenu a été déplacé.</p>
      <Link to="/" className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-semibold no-underline">
        Retour à l'accueil
      </Link>
    </div>
  )
}
