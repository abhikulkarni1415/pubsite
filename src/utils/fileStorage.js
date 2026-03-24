/**
 * File Storage - Supabase Storage backend
 *
 * Bucket: b2breports-assets (create as PUBLIC in Supabase dashboard)
 */

import { supabase } from '../supabase/client'
import { auth } from '../firebase/config'

const BUCKET = 'b2breports-assets'

export const uploadFile = async (file, folder) => {
  const uid = auth.currentUser?.uid ?? 'anon'
  const ext = file.name.split('.').pop()
  const unique = `${uid}-${Date.now()}.${ext}`
  const path = `${folder}/${unique}`

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { cacheControl: '3600', upsert: false })

  if (error) throw new Error(`Upload failed: ${error.message}`)

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return { path, url: data.publicUrl }
}

export const getPublicUrl = (path) => {
  if (!path) return null
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
  return data.publicUrl
}

export const deleteStorageFile = async (path) => {
  const { error } = await supabase.storage.from(BUCKET).remove([path])
  if (error) throw new Error(`Delete failed: ${error.message}`)
  return true
}

export const downloadFromUrl = (url, fileName) => {
  if (!url) return false
  const link = document.createElement('a')
  link.href = url
  link.download = fileName || 'download'
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  return true
}

// Legacy shim for existing components that still call getBlobUrl.
export const getBlobUrl = (pathOrId) => {
  if (!pathOrId) return Promise.resolve(null)
  if (pathOrId.includes('/')) return Promise.resolve(getPublicUrl(pathOrId))
  return Promise.resolve(null)
}

// Legacy no-ops so stale imports do not crash old code paths.
export const saveFile = async () => null
export const initFileDB = async () => null
