import { createContext, useContext, useState, type ReactNode } from 'react'
import { SYNC_QUEUE, type SyncOpRow } from '@/modules/settings/sync-data'

interface SyncContextValue {
  queue: SyncOpRow[]
  pendingCount: number
  failedCount: number
  retry: (id: string) => void
  syncNow: () => void
}

const SyncContext = createContext<SyncContextValue | null>(null)

export function SyncProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<SyncOpRow[]>(SYNC_QUEUE)

  const retry = (id: string) => {
    setQueue((prev) => prev.filter((r) => r.id !== id))
  }

  // Sync now resolves only pending operations — failed ones still need
  // their own Retry (they may need a resolved conflict, not just a resend).
  const syncNow = () => {
    setQueue((prev) => prev.filter((r) => r.status !== 'pending'))
  }

  const pendingCount = queue.filter((r) => r.status === 'pending').length
  const failedCount = queue.filter((r) => r.status === 'failed').length

  return (
    <SyncContext.Provider value={{ queue, pendingCount, failedCount, retry, syncNow }}>
      {children}
    </SyncContext.Provider>
  )
}

export function useSyncQueue() {
  const ctx = useContext(SyncContext)
  if (!ctx) throw new Error('useSyncQueue must be used within a SyncProvider')
  return ctx
}
