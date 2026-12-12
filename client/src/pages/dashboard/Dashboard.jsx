import { useEffect, useState } from 'react'
import { FileText, Gauge, ArrowUpRight, Plus, RefreshCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import { useAuth } from '../../context/AuthContext'
import { resumeService } from '../../services/resumeService'
import { DASHBOARD_LIMIT } from '../../utils/constants'
import { formatDate, parseResumeScore } from '../../utils/helpers'

export default function Dashboard() {
  const { user } = useAuth()
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadResumes = async () => {
    setLoading(true)
    setError('')

    try {
      const { data } = await resumeService.getMyResumes()
      setResumes(Array.isArray(data.resumes) ? data.resumes : [])
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load your resume data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    resumeService.getMyResumes()
      .then(({ data }) => {
        if (active) {
          setResumes(Array.isArray(data.resumes) ? data.resumes : [])
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || 'Unable to load your resume data.')
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const analyzedResumes = resumes.filter((resume) => resume.analysis)
  const scores = analyzedResumes
    .map((resume) => parseResumeScore(resume.analysis))
    .filter((score) => score !== null)
  const averageScore = scores.length
    ? Math.round(scores.reduce((total, score) => total + score, 0) / scores.length)
    : null
  const recentResumes = resumes.slice(0, DASHBOARD_LIMIT)

  return (
    <div className="dashboard-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Welcome back, {user?.name?.split(' ')[0] || 'there'}.</h1>
          <p>Here is the latest activity across your resumes.</p>
        </div>
        <Link to="/resumes/upload">
          <Button icon={Plus}>Upload resume</Button>
        </Link>
      </section>

      {error ? (
        <div className="dashboard-alert" role="alert">
          <span>{error}</span>
          <button type="button" onClick={loadResumes}>Retry</button>
        </div>
      ) : null}

      {loading ? (
        <div className="dashboard-loading"><Loader label="Loading resume activity" /></div>
      ) : (
        <>
          <section className="metric-grid" aria-label="Resume summary">
            <article className="metric-card card">
              <div className="metric-icon metric-icon-primary"><FileText size={20} /></div>
              <div>
                <p>Total resumes</p>
                <strong>{resumes.length}</strong>
              </div>
              <Link className="metric-link" to="/resumes" aria-label="View all resumes">
                <ArrowUpRight size={18} />
              </Link>
            </article>
            <article className="metric-card card">
              <div className="metric-icon metric-icon-success"><Gauge size={20} /></div>
              <div>
                <p>Average score</p>
                <strong>{averageScore === null ? '--' : `${averageScore}/100`}</strong>
              </div>
            </article>
            <article className="metric-card card">
              <div className="metric-icon metric-icon-secondary"><RefreshCcw size={20} /></div>
              <div>
                <p>Analyzed resumes</p>
                <strong>{analyzedResumes.length}</strong>
              </div>
            </article>
          </section>

          <section className="card recent-card">
            <header className="card-header">
              <div>
                <h2>Recent resumes</h2>
                <p className="section-subtitle">Your most recently added documents</p>
              </div>
              {resumes.length ? <Link className="text-link" to="/resumes">View all</Link> : null}
            </header>
            <div className="card-body recent-card-body">
              {recentResumes.length ? (
                <div className="recent-list">
                  {recentResumes.map((resume) => {
                    const score = parseResumeScore(resume.analysis)
                    return (
                      <Link
                        key={resume._id}
                        className="recent-row"
                        to={resume._id ? `/resumes/${resume._id}` : '/resumes'}
                      >
                        <div className="recent-file">
                          <span className="recent-file-icon"><FileText size={18} /></span>
                          <div>
                            <strong>{resume.originalName || resume.filename}</strong>
                            <span>{formatDate(resume.createdAt)}</span>
                          </div>
                        </div>
                        {resume.analysis ? (
                          <span className={`score-badge ${score !== null && score < 70 ? 'score-warning' : ''}`}>
                            {score === null ? 'Analyzed' : `${score}/100`}
                          </span>
                        ) : (
                          <span className="badge badge-warning">Needs analysis</span>
                        )}
                        <ArrowUpRight className="recent-arrow" size={18} />
                      </Link>
                    )
                  })}
                </div>
              ) : (
                <div className="empty-state">
                  <span className="empty-state-icon"><FileText size={24} /></span>
                  <h3>No resumes yet</h3>
                  <p>Upload your first PDF to start a detailed resume analysis.</p>
                  <Link to="/resumes/upload">
                    <Button icon={Plus}>Upload resume</Button>
                  </Link>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
