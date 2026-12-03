import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Home,
  Briefcase,
  Users,
  CalendarCheck,
  DollarSign,
  BarChart2,
  ShieldCheck,
  ArrowLeftRight,
  Settings,
  Mic,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'

const NAV = [
  { to: '/', label: 'Dashboard', Icon: Home, end: true },
  { to: '/memberships', label: 'Memberships', Icon: Briefcase, end: false },
  { to: '/members', label: 'Members', Icon: Users, end: false },
  { to: '/attendance', label: 'Attendance', Icon: CalendarCheck, end: false },
  { to: '/payments', label: 'Payments', Icon: DollarSign, end: false },
  { to: '/reports', label: 'Reports', Icon: BarChart2, end: false },
  { to: '/staff', label: 'Staff & Roles', Icon: ShieldCheck, end: false },
  { to: '/sync', label: 'Sync status', Icon: ArrowLeftRight, end: false },
  { to: '/settings', label: 'Settings', Icon: Settings, end: false },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(true)

  return (
    <aside
      className={`flex shrink-0 flex-col justify-between rounded-r-3xl bg-nav-bg py-5 transition-all duration-200 ${
        collapsed ? 'w-16 items-center' : 'w-56 px-3'
      }`}
    >
      <div className={`flex flex-col gap-6 ${collapsed ? 'items-center' : ''}`}>
        <div
          className={`flex items-center gap-2 ${collapsed ? '' : 'px-1'}`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-nav-bg">
            K*
          </div>
          {!collapsed && (
            <span className="truncate text-sm font-medium text-white">
              Aelin Gym
            </span>
          )}
        </div>

        <nav className="flex flex-col gap-1.5">
          {NAV.map(({ to, label, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand text-brand-foreground'
                    : 'text-white/40 hover:bg-white/5 hover:text-white/70'
                } ${collapsed ? 'justify-center px-0 py-2.5' : ''}`
              }
              title={label}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className={`flex flex-col gap-3 ${collapsed ? 'items-center' : ''}`}>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className={`flex h-10 w-10 items-center justify-center rounded-xl text-white/40 hover:bg-white/5 hover:text-white/70 ${collapsed ? '' : 'self-start'}`}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronsRight className="h-[18px] w-[18px]" />
          ) : (
            <ChevronsLeft className="h-[18px] w-[18px]" />
          )}
        </button>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white/40 hover:bg-white/5 hover:text-white/70"
        >
          <Mic className="h-[18px] w-[18px]" />
        </button>

        <div className="h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-brand to-nav-bg" />
      </div>
    </aside>
  )
}
