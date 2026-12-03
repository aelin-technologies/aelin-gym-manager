import { CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react'

export default function SyncStatusBanner({
  pendingCount,
  failedCount,
  lastSynced,
  onSyncNow,
}: {
  pendingCount: number
  failedCount: number
  lastSynced: string
  onSyncNow: () => void
}) {
  const hasIssues = failedCount > 0
  const hasPending = pendingCount > 0

  return (
    <div
      className={`flex items-center justify-between rounded-2xl p-5 ${
        hasIssues ? 'bg-danger/10' : hasPending ? 'bg-chip' : 'bg-success/10'
      }`}
    >
      <div className="flex items-center gap-3">
        {hasIssues ? (
          <AlertTriangle className="h-5 w-5 text-danger" />
        ) : (
          <CheckCircle2 className={`h-5 w-5 ${hasPending ? 'text-brand' : 'text-success'}`} />
        )}
        <div>
          <p
            className={`text-sm font-semibold ${
              hasIssues ? 'text-danger' : hasPending ? 'text-brand' : 'text-success'
            }`}
          >
            {hasIssues
              ? 'Attention required'
              : hasPending
                ? 'Online · Syncing'
                : 'Online · Synced'}
          </p>
          <p className="text-xs text-body-muted">Last synced {lastSynced}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onSyncNow}
        disabled={!hasPending}
        className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-heading shadow-sm hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
      >
        <RefreshCw className="h-4 w-4" />
        Sync now
      </button>
    </div>
  )
}
