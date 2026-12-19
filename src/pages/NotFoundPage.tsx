import { Link } from 'react-router-dom'
import { useLang, useTitle } from '../lib/i18n'

export default function NotFoundPage() {
  const { c } = useLang()
  useTitle()
  return (
    <div className="max-w-[760px] mx-auto px-6 py-24 flex flex-col gap-5 items-start">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{c.ui.notFound.code}</p>
      <h1 className="text-[36px] md:text-[44px] font-bold tracking-tight">{c.ui.notFound.title}</h1>
      <p className="text-lg text-muted">{c.ui.notFound.text}</p>
      <Link to="/" className="bg-accent hover:bg-accent-hover text-on-accent px-6 py-3.5 rounded-xl font-semibold no-underline">
        {c.ui.notFound.back}
      </Link>
    </div>
  )
}
