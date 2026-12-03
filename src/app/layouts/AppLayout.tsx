import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/layout/Sidebar'

export default function AppLayout() {
  return (
    <div className="flex h-dvh w-full bg-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-white p-6">
        <Outlet />
      </main>
    </div>
  )
}
