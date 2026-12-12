import api from './api'

export const resumeService = {
  upload(file) {
    const formData = new FormData()
    formData.append('resume', file)

    return api.post('/resume/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
  extract(filename) {
    return api.post(`/resume/extract/${encodeURIComponent(filename)}`)
  },
  analyze(filename) {
    return api.post(`/resume/analyze/${encodeURIComponent(filename)}`)
  },
  getMyResumes() {
    return api.get('/resume/my-resumes')
  },
  deleteResume(id) {
    return api.delete(`/resume/${encodeURIComponent(id)}`)
  },
}
