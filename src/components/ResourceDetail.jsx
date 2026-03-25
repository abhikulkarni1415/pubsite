import React, { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { generateDownloadPDF, downloadResourceFile, redirectToWebinar } from '../utils/pdfGenerator'
import { ensurePrivacyField } from '../utils/downloadForm'
import { formatPublishDate } from '../utils/timeFormatter'
import techreportsLogo from '../assets/techreports.png'
import { useAuth } from '../context/AuthContext'

const ResourceDetail = () => {
  const { resourceId } = useParams()
  const navigate = useNavigate()
  const { isAuth, user, loading } = useAuth()
  const [resource, setResource] = useState(null)
  const [coverImageUrl, setCoverImageUrl] = useState(null)
  const [logoImageUrl, setLogoImageUrl] = useState(null)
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

  // Fetch resource data from Firestore
  useEffect(() => {
    const load = async () => {
      const { getResourceById } = await import('../utils/dataManager')
      const found = await getResourceById(resourceId)
      if (found) {
        setResource(found)
        setCoverImageUrl(found.coverImageUrl || null)
        setLogoImageUrl(found.logoUrl || null)
      } else {
        toast.error('Resource not found')
        navigate('/explore')
      }
    }

    load()
  }, [resourceId, navigate])

  useEffect(() => {
    const previousTitle = document.title

    if (resource?.title) {
      document.title = resource.title
    }

    return () => {
      document.title = previousTitle
    }
  }, [resource])

  const formFields = useMemo(() => {
    if (!resource) return []

    const resourceFields = resource?.downloadForm?.fields || []

    if (resource.type === 'webinar') {
      if (!resourceFields.length) return []
      return ensurePrivacyField(resourceFields)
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

  const handleEdit = () => {
    if (!resource?.id || !resource?.type) return
    navigate(`/publish/${resource.type}?edit=${resource.id}`)
  }

  const handleDelete = async () => {
    if (!resource?.id) return
    const isConfirmed = window.confirm('Delete this resource permanently?')
    if (!isConfirmed) return

    const { deleteResource } = await import('../utils/dataManager')
    const result = await deleteResource(resource.id)
    if (!result.success) {
      toast.error(result.error || 'Failed to delete resource')
      return
    }

    toast.success('Resource deleted successfully')
    navigate('/explore')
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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="w-full border-b border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex max-w-[230px] items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800/80 sm:max-w-[320px] sm:px-4"
          >
            <div className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
              Published By
            </div>
            <div className="hidden h-8 w-px bg-gray-200 dark:bg-gray-700 sm:block" />
            <img
              src={techreportsLogo}
              alt="TechReports"
              className="max-h-11 w-auto max-w-[150px] object-contain sm:max-w-[220px]"
            />
          </Link>
          {logoImageUrl ? (
            <div className="inline-flex max-w-[210px] items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800/80 sm:max-w-[280px] sm:px-4">
              <div className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400">
                Featured Partner
              </div>
              <div className="hidden h-8 w-px bg-gray-200 dark:bg-gray-700 sm:block" />
              <img
                src={logoImageUrl}
                alt="Resource Logo"
                className="max-h-10 w-auto max-w-[120px] object-contain sm:max-w-[170px]"
                loading="lazy"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!loading && isAuth && !!user && (
          <div className="mb-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleEdit}
              className="inline-flex items-center rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10 transition"
            >
              Update Resource
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 transition"
            >
              Remove Resource
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Resource Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5">
              {/* Resource Image/Placeholder */}
              <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 shadow-sm flex items-center justify-center w-full max-w-[360px]">
                {coverImageUrl ? (
                  <img
                    src={coverImageUrl}
                    alt={resource.title}
                    className="w-full h-auto max-h-[340px] object-contain"
                    loading="lazy"
                  />
                ) : (
                  <div className="text-center text-gray-400">
                    <svg className="w-20 h-20 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-500 text-sm">Resource Image</p>
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-1.5">
                  {resource.type}
                </p>
                <h1 className="text-2xl md:text-[2rem] font-bold text-gray-900 dark:text-white leading-tight">
                  {resource.title}
                </h1>
                {resource.publishDate && (
                  <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Published: {formatPublishDate(resource.publishDate)}
                  </p>
                )}
              </div>

              {/* Resource Info */}
              <div className="space-y-5">

              {resource.description && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </h3>
                  <div
                    className="rich-text-content text-base text-gray-600 dark:text-gray-400 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: resource.description }}
                  />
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
                  <div
                    className="rich-text-content text-base text-gray-600 dark:text-gray-400 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: resource.abstract }}
                  />
                </div>
              )}

              {resource.summary && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Summary
                  </h3>
                  <div
                    className="rich-text-content text-base text-gray-600 dark:text-gray-400 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: resource.summary }}
                  />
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
            </div>
          </motion.div>

          {/* Right: Download Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="h-fit sticky top-8"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 border border-gray-200 dark:border-gray-700 max-w-[380px]">
              {!submitted ? (
                <>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-1.5 leading-tight">
                    {resource?.downloadForm?.heading?.trim() || (resource.type === 'webinar' ? 'Join Webinar' : `Download the ${resource.type === 'whitepaper' ? 'white paper' : 'resource'}`)}
                  </h2>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                    {resource.type === 'webinar' 
                      ? resource.webinarType === 'upcoming' 
                        ? 'Register for this upcoming webinar'
                        : 'Watch the recorded webinar'
                      : 'Fill your details to download'}
                  </p>

                  {resource.type === 'webinar' && formFields.length === 0 ? (
                    <button
                      onClick={handleDownload}
                      className="w-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2 px-4 rounded-md transition flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {resource.webinarType === 'upcoming' ? 'Register Now' : 'Watch Now'}
                    </button>
                  ) : (
                    <form onSubmit={handleDownload} className="space-y-3">
                      {formFields.map(field => (
                        <div key={field.id}>
                          {field.type !== 'checkbox' && field.type !== 'radio' && field.type !== 'dropdown' && (
                            <>
                              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                                {field.label}{field.required ? ' *' : ''}
                              </label>
                              {field.type === 'textarea' ? (
                                <textarea
                                  name={field.id}
                                  value={formData[field.id] || ''}
                                  onChange={handleInputChange}
                                  placeholder={field.placeholder || ''}
                                  rows={3}
                                  className={`w-full px-3 py-2 text-sm rounded-md border transition ${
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
                                  className={`w-full px-3 py-2 text-sm rounded-md border transition ${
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
                              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                                {field.label}{field.required ? ' *' : ''}
                              </label>
                              <div className="space-y-1.5">
                                {(field.options || []).map(option => (
                                  <label key={option} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300">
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

                          {field.type === 'dropdown' && (
                            <div>
                              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                                {field.label}{field.required ? ' *' : ''}
                              </label>
                              <select
                                name={field.id}
                                value={formData[field.id] || ''}
                                onChange={handleInputChange}
                                className={`w-full px-3 py-2 text-sm rounded-md border transition ${
                                  errors[field.id]
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/10'
                                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700'
                                } text-gray-900 dark:text-white focus:outline-none focus:border-primary`}
                              >
                                <option value="">Select an option</option>
                                {(field.options || []).map(option => (
                                  <option key={option} value={option}>{option}</option>
                                ))}
                              </select>
                            </div>
                          )}

                          {field.type === 'checkbox' && (
                            <label className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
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
                        className="w-full bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-2 px-4 rounded-md transition mt-4 flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                        {resource.type === 'webinar'
                          ? (resource.webinarType === 'upcoming' ? 'Register Now' : 'Watch Now')
                          : 'Download Now'}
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

        {resource.footerContent && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-10 border-t-2 border-black bg-gray-100 px-4 py-3 sm:px-6"
          >
            <div
              className="footer-strip-content rich-text-content text-[13px] text-gray-800"
              dangerouslySetInnerHTML={{ __html: resource.footerContent }}
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ResourceDetail
