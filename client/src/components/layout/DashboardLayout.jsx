import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="dashboard-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="dashboard-content">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
