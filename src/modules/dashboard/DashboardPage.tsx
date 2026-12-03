import { Users, CalendarCheck, DollarSign, Clock } from 'lucide-react'
import TopBar from '@/components/layout/TopBar'
import HeroClassCard from './components/HeroClassCard'
import MonthlyGoalCard from './components/MonthlyGoalCard'
import StatCard from './components/StatCard'
import WeeklyAttendanceChart from './components/WeeklyAttendanceChart'
import MembershipMixChart from './components/MembershipMixChart'
import TodaysScheduleCard from './components/TodaysScheduleCard'
import TopMembersCard from './components/TopMembersCard'

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <TopBar name="Sanduni" subtitle="Friday, 06 November · 5 classes on the board" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_300px]">
        <HeroClassCard />
        <MonthlyGoalCard />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} value="1,284" label="Active members" change="+32" />
        <StatCard icon={CalendarCheck} value="186" label="Check-ins today" change="+12%" />
        <StatCard icon={DollarSign} value="LKR 1.2M" label="Revenue · Nov" change="+8.1%" />
        <StatCard icon={Clock} value="52 min" label="Avg. session" change="-3%" positive={false} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_300px]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <WeeklyAttendanceChart />
          <MembershipMixChart />
        </div>
        <div className="flex flex-col gap-5">
          <TodaysScheduleCard />
          <TopMembersCard />
        </div>
      </div>
    </div>
  )
}
