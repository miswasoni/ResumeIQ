export function parseResumeScore(analysis) {
  if (!analysis) return null

  if (typeof analysis === 'object') {
    const score = analysis.overallScore ?? analysis.overall_score ?? analysis.score
    const numericScore = Number(score)
    return Number.isFinite(numericScore) ? Math.min(100, Math.max(0, numericScore)) : null
  }

  const match = String(analysis).match(
    /(?:overall[^0-9]{0,25}|resume[^0-9]{0,25}|score[^0-9]{0,10})[^\d]*(\d{1,3})/i,
  )
  if (!match) return null

  const numericScore = Number(match[1])
  return Number.isFinite(numericScore) ? Math.min(100, Math.max(0, numericScore)) : null
}

export function formatDate(value) {
  if (!value) return 'Recently'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function cleanItems(text) {
  if (!text) return []

  return text
    .split(/\n|;/)
    .map((item) => item.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter((item) => item && item.length > 1)
    .slice(0, 12)
}

export function parseAnalysisText(analysis) {
  if (typeof analysis !== 'string') {
    if (analysis && typeof analysis === 'object') {
      return {
        overallScore: parseResumeScore(analysis),
        atsScore: analysis.atsScore ?? analysis.ats_score ?? null,
        strengths: analysis.strengths || [],
        weaknesses: analysis.weaknesses || [],
        missingSkills: analysis.missingSkills || analysis.missing_skills || [],
        detectedSkills: analysis.detectedSkills || analysis.detected_skills || analysis.skills || [],
        suggestions: analysis.suggestions || analysis.improvements || [],
        feedback: analysis.feedback || '',
      }
    }

    return {
      overallScore: null,
      atsScore: null,
      strengths: [],
      weaknesses: [],
      missingSkills: [],
      detectedSkills: [],
      suggestions: [],
      feedback: '',
    }
  }

  const text = analysis.trim()
  const section = (names) => {
    const headingPattern = names
      .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|')
    const match = text.match(
      new RegExp(`(?:${headingPattern})[^:\\n]*:?\\s*([\\s\\S]*?)(?=\\n\\s*(?:${headingPattern}|Overall|ATS|Strength|Weakness|Detected|Missing|Suggestion|Improvement|Feedback)[^:\\n]*:?\\s*|$)`, 'i'),
    )
    return match ? cleanItems(match[1]) : []
  }

  const atsMatch = text.match(/ATS(?:\s+resume)?\s*(?:score)?[^0-9]{0,20}(\d{1,3})/i)
  const atsScore = atsMatch ? Math.min(100, Math.max(0, Number(atsMatch[1]))) : null

  return {
    overallScore: parseResumeScore(text),
    atsScore,
    strengths: section(['Strengths', 'Strength']),
    weaknesses: section(['Weaknesses', 'Weakness']),
    missingSkills: section(['Missing Skills', 'Missing Skill', 'Skills to Add']),
    detectedSkills: section(['Detected Skills', 'Skills']),
    suggestions: section(['Suggestions', 'Suggestions for Improvement', 'Improvements']),
    feedback: text,
  }
}
