export type SyncOpStatus = 'pending' | 'failed'

export interface SyncOpRow {
  id: string
  table: string
  description: string
  queuedAt: string
  status: SyncOpStatus
  error?: string
}

export const SYNC_QUEUE: SyncOpRow[] = [
  { id: '1', table: 'attendance', description: 'Check-in · Amara Kent', queuedAt: '2 min ago', status: 'pending' },
  { id: '2', table: 'payments', description: 'Payment · Jonas Sato · LKR 6,500', queuedAt: '5 min ago', status: 'pending' },
  {
    id: '3',
    table: 'members',
    description: 'Profile update · Dilan Perera',
    queuedAt: '14 min ago',
    status: 'failed',
    error: 'Conflict: record modified on another device',
  },
]
