import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { theme } from '@/lib/theme'
import { REVENUE_TREND } from '../data'

export default function RevenueTrendChart() {
  const total = REVENUE_TREND.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-heading">Revenue</p>
          <p className="text-xs text-body-muted">Selected period</p>
        </div>
        <span className="text-2xl font-semibold text-heading">
          LKR {total.toLocaleString()}
        </span>
      </div>

      <div className="mt-4 h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_TREND}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={theme.brand} stopOpacity={0.35} />
                <stop offset="100%" stopColor={theme.brand} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={theme.brand}
              strokeWidth={2}
              fill="url(#revenueFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-xs text-body-muted">
        {REVENUE_TREND.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  )
}
