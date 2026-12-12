import { useRef, useState } from 'react'
import { FileText, UploadCloud, X } from 'lucide-react'
import Button from '../common/Button'

export default function ResumeUpload({ onUpload, uploading = false, progressLabel }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

  const selectFile = (selectedFile) => {
    if (!selectedFile) return

    if (selectedFile.type !== 'application/pdf') {
      setError('Please select a PDF file.')
      setFile(null)
      return
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('The PDF must be smaller than 10 MB.')
      setFile(null)
      return
    }

    setError('')
    setFile(selectedFile)
  }

  const handleDropArea = (event) => {
    event.preventDefault()
    selectFile(event.dataTransfer.files?.[0])
  }

  const clearFile = () => {
    setFile(null)
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="resume-upload">
      <input
        ref={inputRef}
        className="file-input"
        type="file"
        accept=".pdf,application/pdf"
        onChange={(event) => selectFile(event.target.files?.[0])}
      />

      {!file ? (
        <button
          type="button"
          className="upload-dropzone"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDropArea}
        >
          <span className="upload-icon"><UploadCloud size={26} /></span>
          <strong>Drop your PDF resume here</strong>
          <p>or click to browse from your device</p>
          <span className="upload-limit">PDF only, up to 10 MB</span>
        </button>
      ) : (
        <div className="selected-file">
          <span className="selected-file-icon"><FileText size={22} /></span>
          <div>
            <strong>{file.name}</strong>
            <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
          </div>
          <button type="button" className="icon-button" onClick={clearFile} aria-label="Remove PDF" disabled={uploading}>
            <X size={18} />
          </button>
        </div>
      )}

      {error ? <p className="upload-error" role="alert">{error}</p> : null}

      {file ? (
        <Button
          type="button"
          icon={UploadCloud}
          disabled={uploading}
          onClick={() => onUpload(file)}
          className="upload-submit"
        >
          {uploading ? progressLabel || 'Processing resume' : 'Upload and analyze'}
        </Button>
      ) : null}
    </div>
  )
}
