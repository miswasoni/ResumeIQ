import { useEffect, useState } from 'react'
import { Mail, ShieldCheck } from 'lucide-react'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Loader from '../../components/common/Loader'
import { useAuth } from '../../context/AuthContext'
import { authService } from '../../services/authService'

export default function Profile() {
  const { user, updateLocalProfile } = useAuth()
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    authService.getCurrentUser()
      .then(({ data }) => {
        if (!active) return
        const currentUser = data.user
        setProfile({
          name: currentUser.name || '',
          email: currentUser.email || '',
        })
        updateLocalProfile({
          id: currentUser._id,
          name: currentUser.name,
          email: currentUser.email,
        })
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || 'Unable to load profile information.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [updateLocalProfile])

  const handleChange = (event) => {
    setProfile((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')

    const name = profile.name.trim()
    if (!name) {
      setError('Name cannot be empty.')
      setSaving(false)
      return
    }

    updateLocalProfile({ name })
    setSaving(false)
    setMessage('Display name saved for this device.')
  }

  if (loading) {
    return <div className="dashboard-loading"><Loader label="Loading profile" /></div>
  }

  const initials = profile.name
    ? profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    : 'U'

  return (
    <div className="profile-page">
      <header className="page-heading">
        <p className="eyebrow">Account</p>
        <h1>Profile</h1>
        <p>Review your account information and local display preferences.</p>
      </header>

      <div className="profile-layout">
        <section className="card profile-summary">
          <div className="card-body">
            <span className="profile-avatar">{initials}</span>
            <h2>{profile.name || 'ResumeIQ user'}</h2>
            <p>{profile.email}</p>
            <div className="profile-status"><ShieldCheck size={16} /> Verified account</div>
          </div>
        </section>

        <section className="card profile-form-card">
          <header className="card-header">
            <div>
              <h2>Personal information</h2>
              <p className="section-subtitle">Update the name shown in this app.</p>
            </div>
          </header>
          <div className="card-body">
            <form className="profile-form" onSubmit={handleSubmit}>
              <Input
                label="Full name"
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
              />
              <Input
                label="Email address"
                name="email"
                type="email"
                value={profile.email}
                disabled
                hint="Email changes require a backend profile update endpoint."
              />

              {error ? <p className="auth-error" role="alert">{error}</p> : null}
              {message ? <p className="profile-success" role="status">{message}</p> : null}

              <div className="profile-actions">
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : 'Save display name'}
                </Button>
              </div>
            </form>
          </div>
        </section>
      </div>

      <section className="card profile-security">
        <div className="card-body">
          <span className="profile-security-icon"><Mail size={20} /></span>
          <div>
            <h3>Account security</h3>
            <p>Authentication is protected through the backend JWT session.</p>
          </div>
          <span className="badge badge-success">Secured</span>
        </div>
      </section>
    </div>
  )
}
