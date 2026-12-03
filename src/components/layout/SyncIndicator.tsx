import { Link } from 'react-router-dom'
import { useSyncQueue } from '@/app/providers/SyncProvider'

export default function SyncIndicator() {
  const { pendingCount, failedCount } = useSyncQueue()
  const hasIssues = failedCount > 0
  const hasPending = pendingCount > 0

  const label = hasIssues ? 'Attention required' : hasPending ? 'Syncing' : 'Synced'
  const dot = hasIssues ? 'bg-danger' : hasPending ? 'bg-brand animate-pulse' : 'bg-success'
  const text = hasIssues ? 'text-danger' : hasPending ? 'text-brand' : 'text-success'

  return (
    <Link
      to="/sync"
      className="flex items-center gap-2 rounded-full bg-surface-muted px-3 py-2 text-xs font-medium hover:bg-chip"
      title={`${pendingCount} pending, ${failedCount} failed`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      <span className={text}>{label}</span>
    </Link>
  )
}
