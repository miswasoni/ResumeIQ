export default function ScoreCard({ label, score, accent = 'primary' }) {
  const numericScore = score === null || score === undefined ? null : Number(score)
  const display = numericScore === null || !Number.isFinite(numericScore) ? '--' : `${Math.min(100, Math.max(0, numericScore))}`
  const circumference = 2 * Math.PI * 54
  const progress = numericScore === null || !Number.isFinite(numericScore)
    ? 0
    : Math.min(100, Math.max(0, numericScore))
  const offset = circumference - (progress / 100) * circumference

  return (
    <article className={`score-card card score-card-${accent}`}>
      <div className="score-ring">
        <svg viewBox="0 0 124 124" aria-label={`${label}: ${display}`}>
          <circle className="score-ring-track" cx="62" cy="62" r="54" />
          <circle
            className="score-ring-progress"
            cx="62"
            cy="62"
            r="54"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="score-ring-value">
          <strong>{display}</strong>
          {numericScore !== null ? <span>/100</span> : null}
        </div>
      </div>
      <p>{label}</p>
    </article>
  )
}
