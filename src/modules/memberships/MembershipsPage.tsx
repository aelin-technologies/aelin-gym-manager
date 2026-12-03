import { Plus } from 'lucide-react'
import { PLANS } from './data'
import PlanCard from './components/PlanCard'

export default function MembershipsPage() {
  const activeCount = PLANS.filter((p) => p.isActive).length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-heading">Memberships</h1>
          <p className="mt-1 text-sm text-body-muted">
            {activeCount} active plan{activeCount === 1 ? '' : 's'} ·{' '}
            {PLANS.length} total
          </p>
        </div>

        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add plan
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  )
}
