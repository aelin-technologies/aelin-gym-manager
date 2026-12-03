import type { GymRole } from '../data'
import { ROLE_LABEL } from '../data'

const STYLES: Record<GymRole, string> = {
  owner: 'bg-chip text-brand',
  manager: 'bg-success/10 text-success',
  receptionist: 'bg-surface-muted text-heading',
  trainer: 'bg-surface-muted text-body-muted',
}

export default function RoleBadge({ role }: { role: GymRole }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${STYLES[role]}`}>
      {ROLE_LABEL[role]}
    </span>
  )
}
