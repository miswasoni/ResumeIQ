import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import ResumeUpload from '../../components/resume/ResumeUpload'
import { resumeService } from '../../services/resumeService'

export default function UploadResume() {
  const navigate = useNavigate()
  const [uploading, setUploading] = useState(false)
  const [progressLabel, setProgressLabel] = useState('')
  const [error, setError] = useState('')

  const handleUpload = async (file) => {
    setUploading(true)
    setError('')

    try {
      setProgressLabel('Uploading PDF')
      const { data: uploadData } = await resumeService.upload(file)
      const resume = uploadData.resume

      setProgressLabel('Extracting text')
      await resumeService.extract(resume.filename)

      setProgressLabel('Running AI analysis')
      await resumeService.analyze(resume.filename)

      navigate(`/resumes/${resume.resumeId}`)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Resume processing failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="upload-page">
      <header className="page-heading">
        <p className="eyebrow">Resume analysis</p>
        <h1>Upload a resume</h1>
        <p>Upload a PDF to extract text and receive AI-powered feedback.</p>
      </header>

      <div className="upload-layout">
        <section className="card upload-main">
          <div className="card-body">
            <ResumeUpload
              onUpload={handleUpload}
              uploading={uploading}
              progressLabel={progressLabel}
            />
            {error ? <p className="upload-error upload-error-page" role="alert">{error}</p> : null}
          </div>
        </section>

        <aside className="card upload-guidance">
          <div className="card-body">
            <h2>What happens next?</h2>
            <ol className="upload-steps">
              <li><span><CheckCircle2 size={18} /></span><div><strong>Upload</strong><p>Securely add your PDF resume.</p></div></li>
              <li><span><CheckCircle2 size={18} /></span><div><strong>Extract</strong><p>Read the resume content and structure.</p></div></li>
              <li><span><CheckCircle2 size={18} /></span><div><strong>Analyze</strong><p>Receive clear strengths and improvements.</p></div></li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}
