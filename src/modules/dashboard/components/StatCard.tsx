import type { LucideIcon } from 'lucide-react'

export default function StatCard({
  icon: Icon,
  value,
  label,
  change,
  positive = true,
}: {
  icon: LucideIcon
  value: string
  label: string
  change: string
  positive?: boolean
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chip text-brand">
          <Icon className="h-4 w-4" />
        </div>
        <span
          className={`text-xs font-medium ${positive ? 'text-success' : 'text-danger'}`}
        >
          {change}
        </span>
      </div>
      <p className="mt-3 text-xl font-semibold text-heading">{value}</p>
      <p className="text-xs text-body-muted">{label}</p>
    </div>
  )
}
