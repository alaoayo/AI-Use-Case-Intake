import { useState, useMemo } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { Building2, Globe, Send, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react'
import './App.css'

function App() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [useCaseType, setUseCaseType] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  // Count words from HTML content
  const wordCount = useMemo(() => {
    const text = description.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    if (!text) return 0
    return text.split(' ').filter(word => word.length > 0).length
  }, [description])

  const minWords = 100

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      ['link'],
      ['clean']
    ],
  }

  const quillFormats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet', 'indent',
    'link'
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!title.trim()) {
      newErrors.title = 'Title is required'
    }
    
    if (wordCount < minWords) {
      newErrors.description = `Description must be at least ${minWords} words (currently ${wordCount} words)`
    }
    
    if (!useCaseType) {
      newErrors.useCaseType = 'Please select a use case type'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Submitted:', { title, description, useCaseType })
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleReset = () => {
    setTitle('')
    setDescription('')
    setUseCaseType('')
    setErrors({})
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return (
      <div className="app-container">
        <div className="success-container animate-fade-in">
          <div className="success-icon">
            <CheckCircle2 size={80} color="#168736" />
          </div>
          <h1>Submission Successful!</h1>
          <p>Thank you for submitting your AI use case. Our team will review it and get back to you soon.</p>
          <button className="btn-primary" onClick={handleReset}>
            Submit Another Use Case
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="ey-logo">
              <span>EY</span>
            </div>
            <div className="header-divider"></div>
            <div className="header-title">
              <Sparkles className="sparkle-icon" size={24} />
              <span>AI Use Case Submission</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Form */}
      <main className="main-content">
        <div className="form-container animate-fade-in">
          <div className="form-header">
            <h1>Submit Your AI Use Case</h1>
            <p>Share your innovative ideas on how AI can transform our work at EY. Your input helps shape the future of our organization.</p>
          </div>

          <form onSubmit={handleSubmit} className="use-case-form">
            {/* Title Field */}
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Title <span className="required">*</span>
              </label>
              <input
                type="text"
                id="title"
                className={`form-input ${errors.title ? 'input-error' : ''}`}
                placeholder="Enter a concise title for your AI use case"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                  if (errors.title) setErrors({ ...errors, title: null })
                }}
              />
              {errors.title && (
                <div className="error-message">
                  <AlertCircle size={14} />
                  <span>{errors.title}</span>
                </div>
              )}
            </div>

            {/* Description Field */}
            <div className="form-group">
              <label className="form-label">
                Use Case Description <span className="required">*</span>
              </label>
              <p className="form-hint">
                Provide a detailed description of your AI use case. Minimum {minWords} words required.
              </p>
              <div className={`editor-container ${errors.description ? 'editor-error' : ''}`}>
                <ReactQuill
                  theme="snow"
                  value={description}
                  onChange={(value) => {
                    setDescription(value)
                    if (errors.description) setErrors({ ...errors, description: null })
                  }}
                  modules={quillModules}
                  formats={quillFormats}
                  placeholder="Describe your AI use case in detail. Include the problem you're trying to solve, the proposed AI solution, expected benefits, and potential challenges..."
                />
              </div>
              <div className="word-count-container">
                <span className={`word-count ${wordCount >= minWords ? 'word-count-valid' : ''}`}>
                  {wordCount} / {minWords} words
                </span>
                {wordCount >= minWords && (
                  <CheckCircle2 size={16} className="word-count-check" />
                )}
              </div>
              {errors.description && (
                <div className="error-message">
                  <AlertCircle size={14} />
                  <span>{errors.description}</span>
                </div>
              )}
            </div>

            {/* Use Case Type */}
            <div className="form-group">
              <label className="form-label">
                Type of Use Case <span className="required">*</span>
              </label>
              <p className="form-hint">
                Select whether this use case is for internal operations or external/client-facing applications.
              </p>
              <div className="type-selector">
                <button
                  type="button"
                  className={`type-card ${useCaseType === 'internal' ? 'type-card-selected' : ''}`}
                  onClick={() => {
                    setUseCaseType('internal')
                    if (errors.useCaseType) setErrors({ ...errors, useCaseType: null })
                  }}
                >
                  <div className="type-icon internal-icon">
                    <Building2 size={32} />
                  </div>
                  <div className="type-content">
                    <h3>Internal</h3>
                    <p>For EY internal operations, processes, and employee productivity</p>
                  </div>
                  <div className="type-check">
                    {useCaseType === 'internal' && <CheckCircle2 size={24} />}
                  </div>
                </button>

                <button
                  type="button"
                  className={`type-card ${useCaseType === 'external' ? 'type-card-selected' : ''}`}
                  onClick={() => {
                    setUseCaseType('external')
                    if (errors.useCaseType) setErrors({ ...errors, useCaseType: null })
                  }}
                >
                  <div className="type-icon external-icon">
                    <Globe size={32} />
                  </div>
                  <div className="type-content">
                    <h3>External</h3>
                    <p>For client-facing solutions, services, and customer experience</p>
                  </div>
                  <div className="type-check">
                    {useCaseType === 'external' && <CheckCircle2 size={24} />}
                  </div>
                </button>
              </div>
              {errors.useCaseType && (
                <div className="error-message">
                  <AlertCircle size={14} />
                  <span>{errors.useCaseType}</span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="form-actions">
              <button
                type="submit"
                className={`btn-submit ${isSubmitting ? 'btn-loading' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Submit Use Case</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 EY. All rights reserved. | Building a better working world</p>
      </footer>
    </div>
  )
}

export default App
