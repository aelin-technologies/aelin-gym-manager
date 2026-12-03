const MEMBERS = [
  { rank: '01', initials: 'NP', name: 'Nadeeshani Perera', sub: 'Unlimited', sessions: 28 },
  { rank: '02', initials: 'KJ', name: 'Kasun Jayawardena', sub: '10-class pack', sessions: 24 },
  { rank: '03', initials: 'DF', name: 'Dilsara Fernando', sub: 'Unlimited', sessions: 21 },
]

export default function TopMembersCard() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-heading">Top members</p>
        <span className="text-xs text-body-muted">November</span>
      </div>

      <ul className="mt-3 space-y-3">
        {MEMBERS.map((m) => (
          <li key={m.rank} className="flex items-center gap-3">
            <span className="w-4 text-xs text-body-muted">{m.rank}</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-xs font-medium text-brand">
              {m.initials}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-heading">{m.name}</p>
              <p className="text-xs text-body-muted">{m.sub}</p>
            </div>
            <span className="text-xs text-body-muted">{m.sessions} sessions</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
