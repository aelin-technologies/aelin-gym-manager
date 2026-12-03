import { Search, Plus } from 'lucide-react'
import type { MemberStatus } from '../data'

const FILTERS: { label: string; value: MemberStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'Blocked', value: 'blocked' },
]

export default function MembersToolbar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
}: {
  query: string
  onQueryChange: (v: string) => void
  filter: MemberStatus | 'all'
  onFilterChange: (v: MemberStatus | 'all') => void
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex rounded-full bg-surface-muted p-1 text-xs">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => onFilterChange(f.value)}
            className={`rounded-full px-3 py-1.5 font-medium transition ${
              filter === f.value
                ? 'bg-heading text-white'
                : 'text-body-muted hover:text-heading'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-sm text-body-muted">
          <Search className="h-4 w-4" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search members"
            className="w-40 bg-transparent text-heading outline-none placeholder:text-body-muted"
          />
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add member
        </button>
      </div>
    </div>
  )
}
