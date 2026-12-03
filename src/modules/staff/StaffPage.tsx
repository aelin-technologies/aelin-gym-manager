import { Plus } from 'lucide-react'
import StaffTable from './components/StaffTable'
import { STAFF } from './data'

export default function StaffPage() {
  const activeCount = STAFF.filter((s) => s.isActive).length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-heading">Staff &amp; Roles</h1>
          <p className="mt-1 text-sm text-body-muted">
            {activeCount} active staff · {STAFF.length} total
          </p>
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Invite staff
        </button>
      </div>

      <StaffTable rows={STAFF} />
    </div>
  )
}
