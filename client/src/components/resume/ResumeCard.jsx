import { FileText, MoreVertical } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, parseResumeScore } from '../../utils/helpers'

export default function ResumeCard({ resume, onDelete }) {
  const resumeId = resume._id
  const score = parseResumeScore(resume.analysis)

  return (
    <article className="resume-card card">
      <div className="resume-card-top">
        <span className="resume-card-icon"><FileText size={21} /></span>
        <button
          type="button"
          className="icon-button"
          onClick={() => onDelete(resume)}
          aria-label={`Delete ${resume.originalName || resume.filename}`}
        >
          <MoreVertical size={18} />
        </button>
      </div>
      <Link className="resume-card-title" to={`/resumes/${resumeId}`}>
        <h3>{resume.originalName || resume.filename}</h3>
        <p>{formatDate(resume.createdAt)}</p>
      </Link>
      <div className="resume-card-footer">
        {resume.analysis ? (
          <span className="score-badge">{score === null ? 'Analyzed' : `${score}/100`}</span>
        ) : (
          <span className="badge badge-warning">Needs analysis</span>
        )}
        <span>{resume.totalPages ? `${resume.totalPages} pages` : 'PDF resume'}</span>
      </div>
    </article>
  )
}
