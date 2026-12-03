import { Bar, BarChart, Cell, ResponsiveContainer } from 'recharts'
import { theme } from '@/lib/theme'
import { HOURLY_TRAFFIC } from '../data'

export default function HourlyTrafficChart() {
  const peak = HOURLY_TRAFFIC.reduce((a, b) => (b.value > a.value ? b : a))

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-heading">Hourly traffic</p>
          <p className="text-xs text-body-muted">Check-ins by hour, today</p>
        </div>
        <span className="rounded-full bg-chip px-3 py-1 text-xs font-medium text-brand">
          Peak {peak.hour}
        </span>
      </div>

      <div className="mt-4 h-[160px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={HOURLY_TRAFFIC} barCategoryGap="30%">
            <Bar dataKey="value" radius={[6, 6, 6, 6]}>
              {HOURLY_TRAFFIC.map((d) => (
                <Cell
                  key={d.hour}
                  fill={d.hour === peak.hour ? theme.brand : theme.brandSoft}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-xs text-body-muted">
        {HOURLY_TRAFFIC.map((d) => (
          <span key={d.hour}>{d.hour}</span>
        ))}
      </div>
    </div>
  )
}
