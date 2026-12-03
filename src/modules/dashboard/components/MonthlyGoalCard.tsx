import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'
import { theme } from '@/lib/theme'

const data = [{ value: 82, fill: theme.brand }]

export default function MonthlyGoalCard() {
  return (
    <div className="rounded-2xl bg-surface-dark p-5 text-white">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/60">Monthly goal</span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
          November
        </span>
      </div>

      <div className="relative mx-auto mt-2 h-[140px] w-[220px]">
        <RadialBarChart
          width={220}
          height={140}
          cx="50%"
          cy="100%"
          innerRadius={85}
          outerRadius={110}
          startAngle={180}
          endAngle={0}
          data={data}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: 'rgba(255,255,255,0.08)' }}
            dataKey="value"
            cornerRadius={20}
          />
        </RadialBarChart>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="text-3xl font-semibold">82%</span>
        </div>
      </div>

      <div className="mt-2 flex justify-between text-center text-xs text-white/60">
        <div>
          <p className="text-sm font-semibold text-white">132</p>
          <p>Classes</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">48</p>
          <p>Personal</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">25</p>
          <p>Online</p>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-white/40">
        205 of 250 sessions
      </p>
    </div>
  )
}
