import { Menu, Bell } from 'lucide-react'

export default function Navbar({ onMenuClick }) {
  const savedUser = localStorage.getItem('resumeiq_user')
  let user

  try {
    user = savedUser ? JSON.parse(savedUser) : null
  } catch {
    user = null
  }

  const initials = user?.name
    ? user.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    : 'U'

  return (
    <header className="navbar">
      <button type="button" className="icon-button navbar-menu" onClick={onMenuClick} aria-label="Open navigation">
        <Menu size={20} />
      </button>
      <div className="navbar-context">
        <span className="navbar-title">ResumeIQ Workspace</span>
      </div>
      <div className="navbar-actions">
        <button type="button" className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>
        <div className="navbar-user" aria-label="Current user">
          <span className="avatar">{initials}</span>
          <div>
            <strong>{user?.name || 'Job seeker'}</strong>
            <span>{user?.email || 'Resume account'}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
