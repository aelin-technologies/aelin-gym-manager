import { Users, Clock, TrendingUp } from 'lucide-react'
import StatCard from '../dashboard/components/StatCard'
import CheckInBar from './components/CheckInBar'
import HourlyTrafficChart from './components/HourlyTrafficChart'
import CheckInList from './components/CheckInList'
import { TODAY_CHECKINS } from './data'

export default function AttendancePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-heading">Attendance</h1>
        <p className="mt-1 text-sm text-body-muted">
          Friday, 06 November · {TODAY_CHECKINS.length} check-ins so far
        </p>
      </div>

      <CheckInBar />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={Users} value={`${TODAY_CHECKINS.length}`} label="Check-ins today" change="+12%" />
        <StatCard icon={Clock} value="22" label="Currently in gym" change="+4" />
        <StatCard icon={TrendingUp} value="6PM" label="Peak hour" change="+9%" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_380px]">
        <HourlyTrafficChart />
        <CheckInList rows={TODAY_CHECKINS} />
      </div>
    </div>
  )
}
