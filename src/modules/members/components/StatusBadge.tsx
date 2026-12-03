import type { MemberStatus } from '../data'

const STYLES: Record<MemberStatus, string> = {
  active: 'bg-success/10 text-success',
  inactive: 'bg-surface-muted text-body-muted',
  blocked: 'bg-danger/10 text-danger',
}

const LABELS: Record<MemberStatus, string> = {
  active: 'Active',
  inactive: 'Inactive',
  blocked: 'Blocked',
}

export default function StatusBadge({ status }: { status: MemberStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  )
}
