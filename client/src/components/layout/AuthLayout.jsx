import { BarChart3, ShieldCheck } from 'lucide-react'
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <main className="auth-shell">
      <section className="auth-panel">
        <div className="auth-brand">
          <span className="brand-mark"><BarChart3 size={20} /></span>
          <span>ResumeIQ</span>
        </div>
        <div className="auth-panel-copy">
          <div className="auth-copy-icon"><ShieldCheck size={22} /></div>
          <h1>Build a resume that gets noticed.</h1>
          <p>Get clear, actionable AI feedback and present your strongest profile to employers.</p>
        </div>
      </section>
      <section className="auth-content">
        <Outlet />
      </section>
    </main>
  )
}
