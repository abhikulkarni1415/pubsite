import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { addWebinar, getResourceById, updateWebinar } from '../../utils/dataManager'
import { uploadFile } from '../../utils/fileStorage'
import { ensurePrivacyField, isPrivacyField } from '../../utils/downloadForm'
import RichTextEditor from '../RichTextEditor'
import toast from 'react-hot-toast'

const stripHtml = (html) => (html || '').replace(/<[^>]*>/g, '').trim()

const PublishWebinar = () => {
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('edit')
  const isEditMode = Boolean(editId)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [footerContent, setFooterContent] = useState('')
  const [speakers, setSpeakers] = useState('')
  const [publishDate, setPublishDate] = useState('')
  const [webinarType, setWebinarType] = useState('upcoming')
  const [datetime, setDatetime] = useState('')
  const [registrationLink, setRegistrationLink] = useState('')
  const [recordedLink, setRecordedLink] = useState('')
  const [coverImage, setCoverImage] = useState(null)
  const [logoImage, setLogoImage] = useState(null)
  const [downloadFormHeading, setDownloadFormHeading] = useState('Download Now')
  const [formFields, setFormFields] = useState(() => ensurePrivacyField([]))
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [formKey, setFormKey] = useState(0)
  const [existingResource, setExistingResource] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isEditMode) return

    const loadResource = async () => {
      const resource = await getResourceById(editId)
      if (!resource || resource.type !== 'webinar') {
        toast.error('Webinar not found')
        navigate('/explore')
        return
      }

      setExistingResource(resource)
      setTitle(resource.title || '')
      setDescription(resource.description || '')
      setFooterContent(resource.footerContent || '')
      setSpeakers(Array.isArray(resource.speakers) ? resource.speakers.join(', ') : (resource.speakers || ''))
      setPublishDate(resource.publishDate || '')
      setWebinarType(resource.webinarType || 'upcoming')
      setDatetime(resource.datetime || '')
      setRegistrationLink(resource.registrationLink || '')
      setRecordedLink(resource.recordedLink || '')
      setDownloadFormHeading(resource?.downloadForm?.heading || 'Download Now')
      setFormFields(ensurePrivacyField(resource?.downloadForm?.fields || []))
      setFormKey(k => k + 1)
    }

    loadResource()
  }, [editId, isEditMode, navigate])

  const addField = () => {
    const newId = `field_${Date.now()}`
    setFormFields(prev => ([
      ...prev,
      {
        id: newId,
        label: 'New Field',
        type: 'text',
        required: false,
        placeholder: ''
      }
    ]))
  }

  const updateField = (id, key, value) => {
    setFormFields(prev => prev.map(field => (
      field.id === id ? { ...field, [key]: value } : field
    )))
  }

  const removeField = (id) => {
    setFormFields(prev => prev.filter(field => (
      field.id !== id || isPrivacyField(field)
    )))
  }

  const addRadioOption = (id) => {
    setFormFields(prev => prev.map(field => (
      field.id === id
        ? { ...field, options: [...(field.options || []), ''] }
        : field
    )))
  }

  const updateRadioOption = (id, index, value) => {
    setFormFields(prev => prev.map(field => {
      if (field.id !== id) return field
      const options = [...(field.options || [])]
      options[index] = value
      return { ...field, options }
    }))
  }

  const removeRadioOption = (id, index) => {
    setFormFields(prev => prev.map(field => {
      if (field.id !== id) return field
      const options = [...(field.options || [])]
      options.splice(index, 1)
      return { ...field, options }
    }))
  }

  const handleCoverChange = (e) => {
    const f = e.target.files && e.target.files[0]
    if (f && !f.type.startsWith('image/')) {
      setErrors(prev => ({ ...prev, cover: 'Please upload a valid image file.' }))
      setCoverImage(null)
      return
    }
    setErrors(prev => ({ ...prev, cover: null }))
    setCoverImage(f)
  }

  const handleLogoChange = (e) => {
    const f = e.target.files && e.target.files[0]
    if (f && !f.type.startsWith('image/')) {
      setErrors(prev => ({ ...prev, logo: 'Please upload a valid image file.' }))
      setLogoImage(null)
      return
    }
    setErrors(prev => ({ ...prev, logo: null }))
    setLogoImage(f)
  }

  const validate = () => {
    const e = {}
    if (!title.trim()) e.title = 'Title is required.'
    if (!stripHtml(description) || stripHtml(description).length < 20) e.description = 'Please add a short description (min 20 characters).'
    if (!speakers.trim()) e.speakers = 'Provide at least one speaker.'
    if (!publishDate) e.publishDate = 'Select a publish date.'
    if (!coverImage && !existingResource?.coverImageUrl) e.cover = 'Upload a cover image.'
    if (!datetime.trim()) e.datetime = 'Set the webinar date/time.'
    if (webinarType === 'upcoming') {
      if (!registrationLink.trim()) e.registrationLink = 'Provide a registration link.'
    }
    if (webinarType === 'recorded') {
      if (!recordedLink.trim()) e.recordedLink = 'Provide a recorded video link.'
    }
    return e
  }
  const handleSubmit = async (ev) => {
    ev.preventDefault()
    setSuccess('')
    const eObj = validate()
    setErrors(eObj)
    if (Object.keys(eObj).length) return

    setSubmitting(true)
    try {
      let coverImageUrl = existingResource?.coverImageUrl || null
      let coverImagePath = existingResource?.coverImagePath || null
      let logoUrl = existingResource?.logoUrl || null
      let logoPath = existingResource?.logoPath || null

      if (coverImage) {
        const r = await uploadFile(coverImage, 'webinar/covers')
        coverImageUrl = r.url; coverImagePath = r.path
      }
      if (logoImage) {
        const r = await uploadFile(logoImage, 'webinar/logos')
        logoUrl = r.url; logoPath = r.path
      }

      const payload = {
        title,
        description,
        footerContent,
        speakers: speakers.split(',').map(s => s.trim()).filter(Boolean),
        publishDate,
        webinarType,
        datetime: webinarType === 'upcoming' ? datetime : '',
        registrationLink: webinarType === 'upcoming' ? registrationLink : '',
        recordedLink: webinarType === 'recorded' ? recordedLink : '',
        coverImageUrl,
        coverImagePath,
        logoUrl,
        logoPath,
        downloadForm: {
          heading: downloadFormHeading.trim() || 'Download Now',
          fields: ensurePrivacyField(formFields)
        }
      }
      // Save to Firestore
      const result = isEditMode
        ? await updateWebinar(editId, payload)
        : await addWebinar(payload)
      if (result.success) {
        toast.success(isEditMode ? 'Webinar updated successfully!' : 'Webinar published successfully!')
        setSuccess(isEditMode ? 'Webinar updated successfully.' : 'Webinar published successfully.')
        if (!isEditMode) {
          setTitle('')
          setDescription('')
          setFooterContent('')
          setSpeakers('')
          setPublishDate('')
          setDatetime('')
          setRegistrationLink('')
          setRecordedLink('')
          setCoverImage(null)
          setLogoImage(null)
          setDownloadFormHeading('Download Now')
          setFormKey(k => k + 1)
        }
        setSubmitting(false)
        setTimeout(() => navigate('/explore'), 1500)
      } else {
        throw new Error(result.error)
      }
    } catch (err) {
      setSubmitting(false)
      setErrors({ submit: 'Failed to submit. ' + err.message })
      toast.error('Failed to publish webinar')
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-8">
        <span className="inline-flex items-center rounded-full bg-primary-light px-4 py-1.5 text-xs md:text-sm font-semibold uppercase tracking-wide text-primary mb-4">
          Webinar
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">{isEditMode ? 'Update Webinar' : 'Publish Webinar'}</h2>
        <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 mt-3 max-w-2xl mx-auto">Provide webinar details: live time or recorded replay, speakers, registration link and optional replay upload.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-8 space-y-6">
        {success && <div className="text-sm text-green-700 bg-green-50 p-3 rounded">{success}</div>}

        <div>
          <label className="block text-sm font-medium text-gray-700">Title *</label>
          <input value={title} onChange={e => setTitle(e.target.value)} dir="auto" className="mt-2 block w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Webinar title" />
          {errors.title && <div className="text-red-600 text-sm mt-1">{errors.title}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Description *</label>
          <div className="mt-2">
            <RichTextEditor key={`description_${formKey}_${editId || 'new'}`} onChange={setDescription} initialValue={description} placeholder="Short description and key takeaways" hasError={!!errors.description} />
          </div>
          {errors.description && <div className="text-red-600 text-sm mt-1">{errors.description}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Footer Content</label>
          <div className="mt-2">
            <RichTextEditor key={`footer_${formKey}_${editId || 'new'}`} onChange={setFooterContent} initialValue={footerContent} placeholder="Add footer content that should appear at bottom of detail page" hasError={false} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Speakers *</label>
          <input value={speakers} onChange={e => setSpeakers(e.target.value)} dir="auto" className="mt-2 block w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Comma-separated speakers (e.g. Jane Doe, John Smith)" />
          {errors.speakers && <div className="text-red-600 text-sm mt-1">{errors.speakers}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Publish Date *</label>
          <input
            type="date"
            value={publishDate}
            onChange={e => setPublishDate(e.target.value)}
            className="mt-2 block w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.publishDate && <div className="text-red-600 text-sm mt-1">{errors.publishDate}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Cover Image *</label>
          <div className="mt-2 flex items-center gap-4">
            <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-gray-100 border border-gray-200 rounded-md hover:bg-gray-50">
              <input type="file" accept="image/*" onChange={handleCoverChange} className="hidden" />
              <span className="text-sm text-gray-700">Select Image</span>
            </label>
            <div className="text-sm text-gray-600">
              {coverImage ? `${coverImage.name} • ${Math.round(coverImage.size / 1024)} KB` : 'No image chosen'}
            </div>
          </div>
          {errors.cover && <div className="text-red-600 text-sm mt-1">{errors.cover}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Logo Image</label>
          <div className="mt-2 flex items-center gap-4">
            <label className="cursor-pointer inline-flex items-center px-4 py-2 bg-gray-100 border border-gray-200 rounded-md hover:bg-gray-50">
              <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
              <span className="text-sm text-gray-700">Select Logo</span>
            </label>
            <div className="text-sm text-gray-600">
              {logoImage ? `${logoImage.name} • ${Math.round(logoImage.size / 1024)} KB` : 'No logo chosen'}
            </div>
          </div>
          {errors.logo && <div className="text-red-600 text-sm mt-1">{errors.logo}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Webinar Type</label>
          <div className="mt-2 flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="webinarType"
                value="upcoming"
                checked={webinarType === 'upcoming'}
                onChange={() => setWebinarType('upcoming')}
              />
              Upcoming
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-gray-700">
              <input
                type="radio"
                name="webinarType"
                value="recorded"
                checked={webinarType === 'recorded'}
                onChange={() => setWebinarType('recorded')}
              />
              Recorded
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Date & Time *</label>
          <input value={datetime} onChange={e => setDatetime(e.target.value)} className="mt-2 block w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="YYYY-MM-DD HH:MM" />
          {errors.datetime && <div className="text-red-600 text-sm mt-1">{errors.datetime}</div>}
        </div>

        {webinarType === 'upcoming' && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Registration Link *</label>
            <input value={registrationLink} onChange={e => setRegistrationLink(e.target.value)} className="mt-2 block w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="https://" />
            {errors.registrationLink && <div className="text-red-600 text-sm mt-1">{errors.registrationLink}</div>}
          </div>
        )}

        {webinarType === 'recorded' && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Recorded Video Link *</label>
            <input value={recordedLink} onChange={e => setRecordedLink(e.target.value)} className="mt-2 block w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="https://" />
            {errors.recordedLink && <div className="text-red-600 text-sm mt-1">{errors.recordedLink}</div>}
          </div>
        )}

        <div className="border-t border-gray-200 pt-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Download Form Heading</label>
            <input
              value={downloadFormHeading}
              onChange={(e) => setDownloadFormHeading(e.target.value)}
              className="mt-2 block w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Download Now"
            />
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Download Form Fields</h3>
            </div>
            <button
              type="button"
              onClick={addField}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-hover"
            >
              + Add Field
            </button>
          </div>

          <div className="space-y-4">
            {formFields.map((field) => (
              <div key={field.id} className="rounded-xl border border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Label</label>
                    <input
                      value={field.label}
                      onChange={(e) => updateField(field.id, 'label', e.target.value)}
                      className="mt-2 block w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Field label"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Type</label>
                    <select
                      value={field.type}
                      onChange={(e) => updateField(field.id, 'type', e.target.value)}
                      disabled={isPrivacyField(field)}
                      className="mt-2 block w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="text">Text</option>
                      <option value="email">Email</option>
                      <option value="phone">Phone</option>
                      <option value="textarea">Textarea</option>
                      <option value="checkbox">Checkbox</option>
                      <option value="radio">Radio</option>
                      <option value="dropdown">Dropdown</option>
                    </select>
                  </div>
                </div>

                {field.type !== 'checkbox' && field.type !== 'radio' && field.type !== 'dropdown' && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700">Placeholder</label>
                    <input
                      value={field.placeholder || ''}
                      onChange={(e) => updateField(field.id, 'placeholder', e.target.value)}
                      className="mt-2 block w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Optional placeholder"
                    />
                  </div>
                )}

                {field.type === 'checkbox' && (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Link Text</label>
                      <input
                        value={field.linkText || ''}
                        onChange={(e) => updateField(field.id, 'linkText', e.target.value)}
                        className="mt-2 block w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Privacy Policy"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Link URL</label>
                      <input
                        value={field.linkUrl || ''}
                        onChange={(e) => updateField(field.id, 'linkUrl', e.target.value)}
                        className="mt-2 block w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="/privacy-policy"
                      />
                    </div>
                  </div>
                )}

                {(field.type === 'radio' || field.type === 'dropdown') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700">Options</label>
                    <div className="mt-2 space-y-2">
                      {(field.options || []).map((option, index) => (
                        <div key={`${field.id}_option_${index}`} className="flex items-center gap-2">
                          <input
                            value={option}
                            onChange={(e) => updateRadioOption(field.id, index, e.target.value)}
                            className="flex-1 border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder={`Option ${index + 1}`}
                          />
                          <button
                            type="button"
                            onClick={() => removeRadioOption(field.id, index)}
                            className="text-sm text-red-600 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addRadioOption(field.id)}
                        className="text-sm text-primary hover:text-primary-hover"
                      >
                        + Add option
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={field.required}
                      onChange={(e) => updateField(field.id, 'required', e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    Required
                  </label>
                  {isPrivacyField(field) ? (
                    <span className="text-sm text-gray-500">Required policy field</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => removeField(field.id)}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {errors.submit && <div className="text-red-600 text-sm">{errors.submit}</div>}

        <div className="flex items-center justify-between">
          <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 bg-primary text-black px-5 py-2 rounded-full font-medium hover:scale-[1.02] transition">
            {submitting ? (isEditMode ? 'Updating...' : 'Publishing...') : (isEditMode ? 'Update Webinar' : 'Publish Webinar')}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="text-sm text-gray-600 hover:underline">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default PublishWebinar
