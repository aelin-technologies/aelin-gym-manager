import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import DashboardPage from '../../modules/dashboard/DashboardPage'
import MembersPage from '../../modules/members/MembersPage'
import MembershipsPage from '../../modules/memberships/MembershipsPage'
import AttendancePage from '../../modules/attendance/AttendancePage'
import PaymentsPage from '../../modules/payments/PaymentsPage'
import StaffPage from '../../modules/staff/StaffPage'
import ReportsPage from '../../modules/reports/ReportsPage'
import SettingsPage from '../../modules/settings/SettingsPage'
import SyncStatusPage from '../../modules/settings/SyncStatusPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'members', element: <MembersPage /> },
      { path: 'memberships', element: <MembershipsPage /> },
      { path: 'attendance', element: <AttendancePage /> },
      { path: 'payments', element: <PaymentsPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'staff', element: <StaffPage /> },
      { path: 'sync', element: <SyncStatusPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])
