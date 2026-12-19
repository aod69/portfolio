interface Option {
  value: string
  label: string
  count?: number
}

export default function Chips({ label, options, value, onChange }: { label: string; options: Option[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">{label}</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => {
          const active = o.value === value
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={`min-h-10 text-sm px-3.5 rounded-full border transition-colors ${
                active ? 'bg-accent text-on-accent border-accent font-semibold' : 'bg-surface text-muted border-line hover:text-ink hover:border-subtle font-medium'
              }`}
            >
              {o.label}
              {o.count !== undefined && <span className={active ? 'opacity-80' : 'text-subtle'}> {o.count}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
