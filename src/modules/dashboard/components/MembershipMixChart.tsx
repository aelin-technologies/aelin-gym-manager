import { MoreHorizontal } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import { theme } from '@/lib/theme'

const data = [
  { name: 'Unlimited', value: 52, color: theme.brand },
  { name: '10-class pack', value: 31, color: theme.brandSoft },
  { name: 'Drop-in', value: 17, color: theme.heading },
]

export default function MembershipMixChart() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-heading">Membership mix</p>
        <MoreHorizontal className="h-4 w-4 text-body-muted" />
      </div>

      <div className="relative mx-auto mt-2 h-[140px] w-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={48}
              outerRadius={65}
              startAngle={90}
              endAngle={-270}
              paddingAngle={3}
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} stroke="none" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold text-heading">1,284</span>
          <span className="text-[10px] text-body-muted">members</span>
        </div>
      </div>

      <ul className="mt-3 space-y-2 text-xs text-heading">
        {data.map((d) => (
          <li key={d.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: d.color }}
              />
              {d.name}
            </span>
            <span className="text-body-muted">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
