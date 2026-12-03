import type { CheckInRow } from '../data'

export default function CheckInList({ rows }: { rows: CheckInRow[] }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-heading">Today's check-ins</p>
        <span className="text-xs text-body-muted">{rows.length} total</span>
      </div>

      <ul className="mt-3 divide-y divide-black/5">
        {rows.map((r) => (
          <li key={r.id} className="flex items-center gap-3 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-xs font-medium text-brand">
              {r.initials}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-heading">{r.name}</p>
              <p className="text-xs text-body-muted">
                {r.plan} · {r.branch}
              </p>
            </div>
            <span className="text-xs text-body-muted">{r.time}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
