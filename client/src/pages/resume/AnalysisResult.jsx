import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft, RefreshCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnalysisSection from '../../components/resume/AnalysisSection'
import Loader from '../../components/common/Loader'
import ScoreCard from '../../components/resume/ScoreCard'
import Button from '../../components/common/Button'
import { resumeService } from '../../services/resumeService'
import { formatDate, parseAnalysisText } from '../../utils/helpers'

export default function AnalysisResult() {
  const { id } = useParams()
  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    resumeService.getMyResumes()
      .then(({ data }) => {
        if (!active) return
        const found = (data.resumes || []).find((item) => item._id === id)
        setResume(found || null)
        if (!found) setError('Resume not found.')
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || 'Unable to load this analysis.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

  const runAnalysis = async () => {
    if (!resume) return

    setAnalyzing(true)
    setError('')

    try {
      const { data } = await resumeService.analyze(resume.filename)
      setResume((current) => current ? { ...current, analysis: data.analysis } : current)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to analyze this resume.')
    } finally {
      setAnalyzing(false)
    }
  }

  if (loading) {
    return <div className="dashboard-loading"><Loader label="Loading analysis" /></div>
  }

  if (!resume) {
    return (
      <div className="card">
        <div className="card-body analysis-not-found">
          <h1>Analysis unavailable</h1>
          <p>{error || 'This resume could not be found.'}</p>
          <Link to="/resumes"><Button variant="secondary" icon={ArrowLeft}>Back to resumes</Button></Link>
        </div>
      </div>
    )
  }

  const parsed = parseAnalysisText(resume.analysis)

  return (
    <div className="analysis-page">
      <header className="analysis-heading">
        <div>
          <Link className="back-link" to="/resumes"><ArrowLeft size={16} /> My resumes</Link>
          <p className="eyebrow">AI analysis</p>
          <h1>{resume.originalName || resume.filename}</h1>
          <p>Analyzed {formatDate(resume.updatedAt || resume.createdAt)}</p>
        </div>
        {resume.extractedText ? (
          <Button variant="secondary" icon={RefreshCcw} onClick={runAnalysis} disabled={analyzing}>
            {analyzing ? 'Analyzing...' : 'Run again'}
          </Button>
        ) : null}
      </header>

      {error ? <div className="dashboard-alert" role="alert">{error}</div> : null}

      {!resume.analysis ? (
        <section className="card">
          <div className="empty-state">
            <h3>Analysis not available</h3>
            <p>{resume.extractedText ? 'Run the AI analysis to generate feedback for this resume.' : 'Text has not been extracted yet. Upload the PDF again or extract it first.'}</p>
            {resume.extractedText ? (
              <Button icon={RefreshCcw} onClick={runAnalysis} disabled={analyzing}>
                {analyzing ? 'Analyzing...' : 'Run analysis'}
              </Button>
            ) : null}
          </div>
        </section>
      ) : (
        <>
          <section className="score-grid" aria-label="Resume scores">
            <ScoreCard label="Overall score" score={parsed.overallScore} />
            <ScoreCard label="ATS score" score={parsed.atsScore} accent="secondary" />
          </section>

          <div className="analysis-grid">
            <AnalysisSection title="Strengths" items={parsed.strengths} type="strengths" />
            <AnalysisSection title="Weaknesses" items={parsed.weaknesses} type="weaknesses" />
            <AnalysisSection title="Detected skills" items={parsed.detectedSkills} type="skills" />
            <AnalysisSection title="Missing skills" items={parsed.missingSkills} type="skills" />
            <AnalysisSection title="Improvement suggestions" items={parsed.suggestions} type="suggestions" />
          </div>

          <section className="card detailed-feedback">
            <header className="card-header"><h2>Detailed AI feedback</h2></header>
            <div className="card-body">
              <pre>{parsed.feedback}</pre>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
