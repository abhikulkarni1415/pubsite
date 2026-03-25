export const DEFAULT_PRIVACY_FIELD = {
  id: 'privacy',
  label: 'I agree to the',
  type: 'checkbox',
  required: true,
  linkText: 'Privacy Policy',
  linkUrl: '/privacy-policy'
}

export const isPrivacyField = (field) => {
  if (!field || field.type !== 'checkbox') return false
  const searchable = `${field.id || ''} ${field.label || ''} ${field.linkText || ''}`.toLowerCase()
  return searchable.includes('privacy')
}

const normalizePrivacyField = (field) => ({
  ...field,
  id: field.id || DEFAULT_PRIVACY_FIELD.id,
  label: field.label || DEFAULT_PRIVACY_FIELD.label,
  type: 'checkbox',
  required: true,
  linkText: field.linkText || DEFAULT_PRIVACY_FIELD.linkText,
  linkUrl: field.linkUrl || DEFAULT_PRIVACY_FIELD.linkUrl
})

export const ensurePrivacyField = (fields = []) => {
  const safeFields = Array.isArray(fields) ? fields : []
  const normalized = safeFields.map((field) => (
    isPrivacyField(field) ? normalizePrivacyField(field) : field
  ))

  const nonPrivacy = normalized.filter((field) => !isPrivacyField(field))
  const privacyField = normalized.find(isPrivacyField)

  return [...nonPrivacy, privacyField || { ...DEFAULT_PRIVACY_FIELD }]
}
