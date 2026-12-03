import { MoreHorizontal } from 'lucide-react'
import type { PlanRow } from '../data'

export default function PlanCard({ plan }: { plan: PlanRow }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-medium text-heading">{plan.name}</p>
          <p className="mt-1 text-xs text-body-muted">{plan.description}</p>
        </div>
        <button type="button" className="text-body-muted hover:text-heading">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex items-baseline gap-1">
        <span className="text-2xl font-semibold text-heading">
          {plan.currency} {plan.price.toLocaleString()}
        </span>
        <span className="text-xs text-body-muted">
          / {plan.durationDays === 1 ? 'visit' : `${plan.durationDays} days`}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs">
        <span
          className={`rounded-full px-2.5 py-1 font-medium ${
            plan.isActive
              ? 'bg-success/10 text-success'
              : 'bg-surface-muted text-body-muted'
          }`}
        >
          {plan.isActive ? 'Active' : 'Inactive'}
        </span>
        <span className="text-body-muted">
          {plan.subscribers} subscriber{plan.subscribers === 1 ? '' : 's'}
        </span>
      </div>
    </div>
  )
}
