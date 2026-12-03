import { Bar, BarChart, Cell, ResponsiveContainer } from 'recharts'
import { theme } from '@/lib/theme'

const data = [
  { day: 'Mon', value: 140 },
  { day: 'Tue', value: 120 },
  { day: 'Wed', value: 160 },
  { day: 'Thu', value: 150 },
  { day: 'Fri', value: 214 },
  { day: 'Sat', value: 150 },
  { day: 'Sun', value: 90 },
]

export default function WeeklyAttendanceChart() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-heading">
            Weekly attendance
          </p>
          <p className="text-xs text-body-muted">
            Classes and open gym visits
          </p>
        </div>
        <div className="flex rounded-full bg-surface-muted p-1 text-xs">
          <span className="rounded-full bg-heading px-3 py-1 text-white">
            Week
          </span>
          <span className="px-3 py-1 text-body-muted">Month</span>
          <span className="px-3 py-1 text-body-muted">Year</span>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-2xl font-semibold text-heading">1,146</span>
        <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
          +9% vs last week
        </span>
      </div>

      <div className="mt-4 h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%">
            <Bar dataKey="value" radius={[6, 6, 6, 6]}>
              {data.map((d) => (
                <Cell
                  key={d.day}
                  fill={d.day === 'Fri' ? theme.brand : theme.brandSoft}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-between text-xs text-body-muted">
        {data.map((d) => (
          <span key={d.day}>{d.day}</span>
        ))}
      </div>
    </div>
  )
}
