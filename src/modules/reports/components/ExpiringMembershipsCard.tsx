import { EXPIRING_SOON } from '../data'

export default function ExpiringMembershipsCard() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-heading">Expiring soon</p>
        <span className="text-xs text-body-muted">
          {EXPIRING_SOON.length} memberships
        </span>
      </div>

      <ul className="mt-3 divide-y divide-black/5">
        {EXPIRING_SOON.map((m) => (
          <li key={m.id} className="flex items-center gap-3 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-xs font-medium text-brand">
              {m.initials}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-heading">{m.name}</p>
              <p className="text-xs text-body-muted">
                {m.plan} · expires {m.expires}
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                m.daysLeft <= 3
                  ? 'bg-danger/10 text-danger'
                  : 'bg-surface-muted text-body-muted'
              }`}
            >
              {m.daysLeft}d left
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
