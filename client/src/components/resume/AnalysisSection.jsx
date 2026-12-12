import { CheckCircle2, AlertTriangle, Lightbulb, Target } from 'lucide-react'

const variants = {
  strengths: { icon: CheckCircle2, className: 'analysis-success' },
  weaknesses: { icon: AlertTriangle, className: 'analysis-warning' },
  suggestions: { icon: Lightbulb, className: 'analysis-primary' },
  skills: { icon: Target, className: 'analysis-secondary' },
}

export default function AnalysisSection({ title, items, type = 'suggestions', emptyMessage = 'Not provided in the analysis.' }) {
  const Icon = variants[type]?.icon || Lightbulb
  const className = variants[type]?.className || 'analysis-primary'
  const normalizedItems = Array.isArray(items) ? items.filter(Boolean) : []

  return (
    <section className={`card analysis-section ${className}`}>
      <header className="card-header">
        <div className="analysis-title">
          <span><Icon size={18} /></span>
          <h2>{title}</h2>
        </div>
      </header>
      <div className="card-body">
        {normalizedItems.length ? (
          <ul className="analysis-list">
            {normalizedItems.map((item, index) => (
              <li key={`${title}-${index}`}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="analysis-empty">{emptyMessage}</p>
        )}
      </div>
    </section>
  )
}
