import React, { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { getAllPublishedContent } from '../utils/dataManager'
import { generateDownloadPDF, downloadResourceFile, redirectToWebinar } from '../utils/pdfGenerator'
import { getBlobUrl } from '../utils/fileStorage'
import { ensurePrivacyField } from '../utils/downloadForm'

const ResourceDetail = () => {
  const { resourceId } = useParams()
  const navigate = useNavigate()
  const [resource, setResource] = useState(null)
  const [coverImageUrl, setCoverImageUrl] = useState(null)
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const defaultFormFields = [
    {
      id: 'firstName',
      label: 'First Name',
      type: 'text',
      required: true,
      placeholder: 'John'
    },
    {
      id: 'lastName',
      label: 'Last Name',
      type: 'text',
      required: true,
      placeholder: 'Doe'
    },
    {
      id: 'email',
      label: 'Email',
      type: 'email',
      required: true,
      placeholder: 'john@example.com'
    },
    {
      id: 'phoneNumber',
      label: 'Phone Number',
      type: 'phone',
      required: true,
      placeholder: '1234567890'
    },
  ]

  // Fetch resource data and cover image
  useEffect(() => {
    const allContent = getAllPublishedContent()
    const found = allContent.find(item => item.id === parseInt(resourceId))
    if (found) {
      setResource(found)
      
      // Load cover image if it exists
      if (found.coverFileId) {
        getBlobUrl(found.coverFileId).then(url => {
          setCoverImageUrl(url)
        }).catch(err => {
          console.error('Error loading cover image:', err)
        })
      }
    } else {
      toast.error('Resource not found')
      navigate('/explore')
    }
  }, [resourceId, navigate])

  const formFields = useMemo(() => {
    if (!resource) return []

    const resourceFields = resource?.downloadForm?.fields || []

    if (resource.type === 'webinar') {
      return resourceFields
    }

    if (resourceFields.length) {
      return ensurePrivacyField(resourceFields)
    }

    return ensurePrivacyField(defaultFormFields)
  }, [resource])

  useEffect(() => {
    if (!resource) return
    const initial = {}
    formFields.forEach(field => {
      initial[field.id] = field.type === 'checkbox' ? false : ''
    })
    setFormData(initial)
  }, [resource, formFields])

  const validateForm = () => {
    const newErrors = {}

    formFields.forEach(field => {
      const value = formData[field.id]

      if (field.required) {
        if (field.type === 'checkbox' && !value) {
          newErrors[field.id] = 'This field is required'
          return
        }
        if (field.type !== 'checkbox' && !String(value || '').trim()) {
          newErrors[field.id] = 'This field is required'
          return
        }
      }

      if (field.type === 'email' && value) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())) {
          newErrors[field.id] = 'Valid email is required'
        }
      }

      if (field.type === 'phone' && value) {
        if (!/^\d{10,}$/.test(String(value).replace(/[\s-]/g, ''))) {
          newErrors[field.id] = 'Valid phone number required'
        }
      }
    })

    return newErrors
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    const nextValue = type === 'checkbox' ? checked : value
    setFormData(prev => ({ ...prev, [name]: nextValue }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleDownload = async (e) => {
    e.preventDefault()
    
    // Handle webinar - redirect to link
    if (resource.type === 'webinar' && formFields.length === 0) {
      redirectToWebinar(resource)
      return
    }

    // Handle other resources - collect form data first
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      toast.error('Please fill all fields correctly')
      return
    }

    try {
      // Download or redirect based on resource type
      if (['whitepaper', 'ebook', 'report'].includes(resource.type)) {
        await downloadResourceFile(resource)
      }
      if (resource.type === 'webinar') {
        redirectToWebinar(resource)
      }

      setSubmitted(true)
      toast.success('File downloaded! Check your downloads folder.')
      
      // Show summary for 3 seconds then redirect
      setTimeout(() => {
        navigate('/explore')
      }, 3000)
    } catch (err) {
      toast.error('Failed to download: ' + err.message)
    }
  }

  if (!resource) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-flex items-center gap-2 text-gray-600">
          <span className="inline-flex h-5 w-5 rounded-full border-2 border-gray-300 border-t-primary animate-spin" />
          <span className="text-sm">Loading resource...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.button
          onClick={() => navigate(-1)}
          whileHover={{ x: -5 }}
          className="mb-8 flex items-center gap-2 text-primary hover:text-primary-hover transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Resource Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Resource Image/Placeholder */}
            <div className="mb-8 rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 h-64 md:h-80 lg:h-96 flex items-center justify-center shadow-lg">
              {coverImageUrl ? (
                <img 
                  src={coverImageUrl} 
                  alt={resource.title} 
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              ) : (
                <div className="text-center text-gray-400">
                  <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500">Resource Image</p>
                </div>
              )}
            </div>

            {/* Resource Info */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
                  {resource.type}
                </p>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  {resource.title}
                </h1>
              </div>

              {resource.description && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {resource.description}
                  </p>
                </div>
              )}

              {resource.authors && resource.authors.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Authors
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-400">
                    {Array.isArray(resource.authors) ? resource.authors.join(', ') : resource.authors}
                  </p>
                </div>
              )}

              {resource.abstract && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Abstract
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {resource.abstract}
                  </p>
                </div>
              )}

              {resource.summary && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Summary
                  </h3>
                  <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {resource.summary}
                  </p>
                </div>
              )}

              {resource.webinarType && (
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    resource.webinarType === 'upcoming'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {resource.webinarType === 'upcoming' ? '📅 Upcoming' : '✓ Recorded'}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Download Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="h-fit sticky top-8"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
              {!submitted ? (
                <>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {resource.type === 'webinar' ? 'Join Webinar' : 'Download Resource'}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                    {resource.type === 'webinar' 
                      ? resource.webinarType === 'upcoming' 
                        ? 'Register for this upcoming webinar'
                        : 'Watch the recorded webinar'
                      : 'Fill your details to download'}
                  </p>

                  {resource.type === 'webinar' ? (
                    <button
                      onClick={handleDownload}
                      className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {resource.webinarType === 'upcoming' ? 'Register Now' : 'Watch Now'}
                    </button>
                  ) : (
                    <form onSubmit={handleDownload} className="space-y-4">
                      {formFields.map(field => (
                        <div key={field.id}>
                          {field.type !== 'checkbox' && field.type !== 'radio' && (
                            <>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                {field.label}{field.required ? ' *' : ''}
                              </label>
                              {field.type === 'textarea' ? (
                                <textarea
                                  name={field.id}
                                  value={formData[field.id] || ''}
                                  onChange={handleInputChange}
                                  placeholder={field.placeholder || ''}
                                  rows={4}
                                  className={`w-full px-4 py-3 rounded-lg border-2 transition ${
                                    errors[field.id]
                                      ? 'border-red-500 bg-red-50 dark:bg-red-900/10'
                                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700'
                                  } text-gray-900 dark:text-white focus:outline-none focus:border-primary`}
                                />
                              ) : (
                                <input
                                  type={field.type === 'phone' ? 'tel' : field.type}
                                  name={field.id}
                                  value={formData[field.id] || ''}
                                  onChange={handleInputChange}
                                  placeholder={field.placeholder || ''}
                                  className={`w-full px-4 py-3 rounded-lg border-2 transition ${
                                    errors[field.id]
                                      ? 'border-red-500 bg-red-50 dark:bg-red-900/10'
                                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700'
                                  } text-gray-900 dark:text-white focus:outline-none focus:border-primary`}
                                />
                              )}
                            </>
                          )}

                          {field.type === 'radio' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                {field.label}{field.required ? ' *' : ''}
                              </label>
                              <div className="space-y-2">
                                {(field.options || []).map(option => (
                                  <label key={option} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <input
                                      type="radio"
                                      name={field.id}
                                      value={option}
                                      checked={formData[field.id] === option}
                                      onChange={handleInputChange}
                                      className="h-4 w-4 border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <span>{option}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          )}

                          {field.type === 'checkbox' && (
                            <label className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
                              <input
                                type="checkbox"
                                name={field.id}
                                checked={!!formData[field.id]}
                                onChange={handleInputChange}
                                className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                              />
                              <span>
                                {field.label}{field.required ? ' *' : ''}
                                {field.linkUrl && field.linkText && (
                                  <>
                                    {' '}
                                    <a href={field.linkUrl} className="text-primary hover:underline">
                                      {field.linkText}
                                    </a>
                                  </>
                                )}
                              </span>
                            </label>
                          )}

                          {errors[field.id] && (
                            <p className="text-red-600 text-xs mt-1">{errors[field.id]}</p>
                          )}
                        </div>
                      ))}

                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 rounded-lg transition mt-6 flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        Download Now
                      </button>
                    </form>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    Downloaded Successfully!
                  </h3>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-left space-y-2 text-sm">
                    {formFields.length > 0 ? (
                      formFields.map(field => (
                        field.type !== 'checkbox' ? (
                          <p key={field.id}>
                            <strong>{field.label}:</strong> {formData[field.id] || '—'}
                          </p>
                        ) : (
                          <p key={field.id}>
                            <strong>{field.label}:</strong> {formData[field.id] ? 'Yes' : 'No'}
                          </p>
                        )
                      ))
                    ) : (
                      <p><strong>Resource:</strong> {resource.title}</p>
                    )}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mt-4">
                    Redirecting to explore page...
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ResourceDetail
