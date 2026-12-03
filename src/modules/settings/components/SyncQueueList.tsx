import { RotateCcw } from 'lucide-react'
import type { SyncOpRow } from '../sync-data'

export default function SyncQueueList({
  rows,
  onRetry,
}: {
  rows: SyncOpRow[]
  onRetry: (id: string) => void
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-heading">Pending &amp; failed operations</p>
        <span className="text-xs text-body-muted">{rows.length} in queue</span>
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 text-center text-sm text-body-muted">
          Nothing queued — all changes are synced.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-black/5">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center gap-3 py-3">
              <span
                className={`h-2 w-2 rounded-full ${
                  r.status === 'failed' ? 'bg-danger' : 'bg-brand'
                }`}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-heading">{r.description}</p>
                <p className="text-xs text-body-muted">
                  {r.table} · queued {r.queuedAt}
                  {r.error ? ` · ${r.error}` : ''}
                </p>
              </div>
              {r.status === 'failed' && (
                <button
                  type="button"
                  onClick={() => onRetry(r.id)}
                  className="flex items-center gap-1 rounded-full bg-surface-muted px-3 py-1.5 text-xs font-medium text-heading hover:bg-chip hover:text-brand"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
