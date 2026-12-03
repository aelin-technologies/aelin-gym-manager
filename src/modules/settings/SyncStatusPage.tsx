import { useSyncQueue } from '@/app/providers/SyncProvider'
import SyncStatusBanner from './components/SyncStatusBanner'
import SyncQueueList from './components/SyncQueueList'

export default function SyncStatusPage() {
  const { queue, pendingCount, failedCount, retry, syncNow } = useSyncQueue()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-heading">Synchronization status</h1>
        <p className="mt-1 text-sm text-body-muted">
          {pendingCount} pending · {failedCount} failed
        </p>
      </div>

      <SyncStatusBanner
        pendingCount={pendingCount}
        failedCount={failedCount}
        lastSynced="2 minutes ago"
        onSyncNow={syncNow}
      />

      <SyncQueueList rows={queue} onRetry={retry} />
    </div>
  )
}
