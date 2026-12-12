import {
  BarChart3,
  FilePlus2,
  Files,
  LayoutDashboard,
  LogOut,
  UserRound,
} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'

const navigation = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Upload Resume', to: '/resumes/upload', icon: FilePlus2 },
  { label: 'My Resumes', to: '/resumes', icon: Files },
  { label: 'Profile', to: '/profile', icon: UserRound },
]

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('resumeiq_token')
    localStorage.removeItem('resumeiq_user')
    navigate('/login', { replace: true })
  }

  return (
    <>
      {open ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={onClose}
        />
      ) : null}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <span className="brand-mark"><BarChart3 size={20} /></span>
          <span>ResumeIQ</span>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="sidebar-label">Workspace</p>
          {navigation.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
              }
              onClick={onClose}
            >
              <Icon size={19} strokeWidth={2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button type="button" className="sidebar-link sidebar-signout" onClick={handleLogout}>
          <LogOut size={19} strokeWidth={2} />
          <span>Sign out</span>
        </button>
      </aside>
    </>
  )
}
