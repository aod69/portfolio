import { TYPE_LABELS, type PostType } from '../lib/posts'

export type Filter = 'tout' | PostType

const OPTIONS: { value: Filter; label: string }[] = [
  { value: 'tout', label: 'Tout' },
  { value: 'application', label: TYPE_LABELS.application + 's' },
  { value: 'astuce', label: TYPE_LABELS.astuce + 's' },
  { value: 'tutoriel', label: TYPE_LABELS.tutoriel + 's' },
]

export default function TypeFilter({ value, onChange, counts }: { value: Filter; onChange: (f: Filter) => void; counts: Record<Filter, number> }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par type">
      {OPTIONS.filter((o) => o.value === 'tout' || o.value === value || counts[o.value] > 0).map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`min-h-11 text-sm px-4 rounded-full border transition-colors ${
              active ? 'bg-ink text-white border-ink font-semibold' : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500 font-medium'
            }`}
          >
            {o.label} <span className={active ? 'text-slate-300' : 'text-slate-500'}>({counts[o.value]})</span>
          </button>
        )
      })}
    </div>
  )
}
