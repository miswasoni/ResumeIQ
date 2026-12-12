import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="not-found-icon"><Compass size={28} /></span>
      <p className="eyebrow">404 error</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <Link to="/dashboard">
        <Button icon={ArrowLeft}>Return to dashboard</Button>
      </Link>
    </main>
  )
}
