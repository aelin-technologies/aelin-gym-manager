import { Search, Bell, Plus } from 'lucide-react'
import SyncIndicator from './SyncIndicator'

export default function TopBar({
  name,
  subtitle,
}: {
  name: string
  subtitle: string
}) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 pb-5">
      <div>
        <h1 className="text-xl font-semibold text-heading">
          Good morning, {name}
        </h1>
        <p className="mt-1 text-sm text-body-muted">{subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        <SyncIndicator />

        <div className="flex items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-sm text-body-muted">
          <Search className="h-4 w-4" />
          <span>Search members, classes</span>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted text-heading"
        >
          <Bell className="h-4 w-4" />
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New class
        </button>
      </div>
    </div>
  )
}
