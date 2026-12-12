import { useEffect, useState } from 'react'
import { FileText, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import Loader from '../../components/common/Loader'
import Modal from '../../components/common/Modal'
import ResumeCard from '../../components/resume/ResumeCard'
import { resumeService } from '../../services/resumeService'

export default function MyResumes() {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const loadResumes = async () => {
    setLoading(true)
    setError('')
    try {
      const { data } = await resumeService.getMyResumes()
      setResumes(Array.isArray(data.resumes) ? data.resumes : [])
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load your resumes.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    resumeService.getMyResumes()
      .then(({ data }) => {
        if (active) setResumes(Array.isArray(data.resumes) ? data.resumes : [])
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'Unable to load your resumes.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const confirmDelete = async () => {
    if (!deleteTarget) return

    setDeleting(true)
    try {
      await resumeService.deleteResume(deleteTarget._id)
      setResumes((current) => current.filter((resume) => resume._id !== deleteTarget._id))
      setDeleteTarget(null)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete this resume.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="resumes-page">
      <header className="page-heading page-heading-row">
        <div>
          <p className="eyebrow">Resume library</p>
          <h1>My resumes</h1>
          <p>Manage uploaded documents and open their latest analyses.</p>
        </div>
        <Link to="/resumes/upload">
          <Button icon={Plus}>Upload resume</Button>
        </Link>
      </header>

      {error ? (
        <div className="dashboard-alert" role="alert">
          <span>{error}</span>
          <button type="button" onClick={loadResumes}>Retry</button>
        </div>
      ) : null}

      {loading ? (
        <div className="dashboard-loading"><Loader label="Loading resumes" /></div>
      ) : resumes.length ? (
        <div className="resume-grid">
          {resumes.map((resume) => (
            <ResumeCard key={resume._id} resume={resume} onDelete={setDeleteTarget} />
          ))}
        </div>
      ) : (
        <section className="card">
          <div className="empty-state">
            <span className="empty-state-icon"><FileText size={24} /></span>
            <h3>No resumes uploaded</h3>
            <p>Your resume history will appear here after the first upload.</p>
            <Link to="/resumes/upload"><Button icon={Plus}>Upload resume</Button></Link>
          </div>
        </section>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete resume?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete resume'}
            </Button>
          </>
        }
      >
        <p className="modal-copy">
          This will permanently delete <strong>{deleteTarget?.originalName || deleteTarget?.filename}</strong> and its analysis.
        </p>
      </Modal>
    </div>
  )
}
