import { Users, CalendarCheck, Wallet, AlertCircle, Download } from 'lucide-react'
import StatCard from '../dashboard/components/StatCard'
import RevenueTrendChart from './components/RevenueTrendChart'
import ExpiringMembershipsCard from './components/ExpiringMembershipsCard'

const RANGES = ['Week', 'Month', 'Year'] as const

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-heading">Reports</h1>
          <p className="mt-1 text-sm text-body-muted">Business performance overview</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex rounded-full bg-surface-muted p-1 text-xs">
            {RANGES.map((r, i) => (
              <span
                key={r}
                className={`rounded-full px-3 py-1.5 font-medium ${
                  i === 1 ? 'bg-heading text-white' : 'text-body-muted'
                }`}
              >
                {r}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-foreground hover:opacity-90"
          >
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-2xl bg-chip px-4 py-3 text-xs text-brand">
        <AlertCircle className="h-4 w-4 shrink-0" />
        Some figures may be incomplete while this device is offline — they
        will update once synced.
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} value="1,284" label="Active members" change="+32" />
        <StatCard icon={CalendarCheck} value="186" label="Today's attendance" change="+12%" />
        <StatCard icon={Wallet} value="LKR 645K" label="Revenue · period" change="+8.1%" />
        <StatCard icon={AlertCircle} value="LKR 18.4K" label="Outstanding balances" change="-6%" positive={false} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_380px]">
        <RevenueTrendChart />
        <ExpiringMembershipsCard />
      </div>
    </div>
  )
}
