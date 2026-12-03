import { UserX } from 'lucide-react'
import type { StaffRow } from '../data'
import RoleBadge from './RoleBadge'

export default function StaffTable({ rows }: { rows: StaffRow[] }) {
  const ownerCount = rows.filter((r) => r.role === 'owner' && r.isActive).length

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-black/5 text-xs text-body-muted">
            <th className="px-5 py-3 font-medium">Staff member</th>
            <th className="px-5 py-3 font-medium">Role</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => {
            const isSoleOwner = s.role === 'owner' && s.isActive && ownerCount <= 1
            return (
              <tr
                key={s.id}
                className="border-b border-black/5 last:border-0 hover:bg-surface-muted/50"
              >
                <td className="flex items-center gap-3 px-5 py-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-xs font-medium text-brand">
                    {s.initials}
                  </div>
                  <div>
                    <p className="font-medium text-heading">{s.name}</p>
                    <p className="text-xs text-body-muted">{s.email}</p>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <RoleBadge role={s.role} />
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-medium ${
                      s.isActive ? 'text-success' : 'text-body-muted'
                    }`}
                  >
                    {s.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    type="button"
                    disabled={isSoleOwner}
                    title={isSoleOwner ? 'Cannot remove the last owner' : 'Remove'}
                    className="ml-auto flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-body-muted hover:bg-danger/10 hover:text-danger disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-body-muted"
                  >
                    <UserX className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
