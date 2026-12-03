import { ChevronRight } from 'lucide-react'
import type { MemberRow } from '../data'
import StatusBadge from './StatusBadge'

export default function MembersTable({ members }: { members: MemberRow[] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-black/5 text-xs text-body-muted">
            <th className="px-5 py-3 font-medium">Member</th>
            <th className="px-5 py-3 font-medium">Member No.</th>
            <th className="px-5 py-3 font-medium">Plan</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 font-medium">Joined</th>
            <th className="px-5 py-3 font-medium">Sessions</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody>
          {members.length === 0 && (
            <tr>
              <td colSpan={7} className="px-5 py-10 text-center text-body-muted">
                No members match this filter.
              </td>
            </tr>
          )}
          {members.map((m) => (
            <tr
              key={m.id}
              className="border-b border-black/5 last:border-0 hover:bg-surface-muted/50"
            >
              <td className="flex items-center gap-3 px-5 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-xs font-medium text-brand">
                  {m.initials}
                </div>
                <div>
                  <p className="font-medium text-heading">{m.name}</p>
                  <p className="text-xs text-body-muted">{m.phone}</p>
                </div>
              </td>
              <td className="px-5 py-3 text-body-muted">{m.memberNo}</td>
              <td className="px-5 py-3 text-heading">{m.plan}</td>
              <td className="px-5 py-3">
                <StatusBadge status={m.status} />
              </td>
              <td className="px-5 py-3 text-body-muted">{m.joined}</td>
              <td className="px-5 py-3 text-heading">{m.sessions}</td>
              <td className="px-5 py-3 text-right">
                <ChevronRight className="ml-auto h-4 w-4 text-body-muted" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
