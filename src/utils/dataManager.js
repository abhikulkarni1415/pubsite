/**
 * Data Manager - Firestore backend
 * Single "resources" collection with a `type` discriminator field.
 * All functions are async and return { success, id } on write or arrays on read.
 */

import { db, auth } from '../firebase/config'
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore'

const COL = 'resources'

const mapDoc = (snapshotDoc) => {
  const data = snapshotDoc.data()
  return {
    ...data,
    id: snapshotDoc.id,
    createdAt: data.createdAt?.toDate?.()?.toISOString() ?? data.createdAt ?? null
  }
}

const addResource = async (data) => {
  try {
    const ref = await addDoc(collection(db, COL), {
      ...data,
      publishedBy: auth.currentUser?.uid ?? null,
      createdAt: serverTimestamp()
    })
    return { success: true, id: ref.id }
  } catch (error) {
    console.error('Error adding resource:', error)
    return { success: false, error: error.message }
  }
}

export const addWhitepaper = (data) => addResource({ ...data, type: 'whitepaper' })
export const addReport = (data) => addResource({ ...data, type: 'report' })
export const addEbook = (data) => addResource({ ...data, type: 'ebook' })
export const addWebinar = (data) => addResource({ ...data, type: 'webinar' })

const updateResource = async (id, data) => {
  try {
    await updateDoc(doc(db, COL, id), {
      ...data,
      updatedAt: serverTimestamp()
    })
    return { success: true, id }
  } catch (error) {
    console.error('Error updating resource:', error)
    return { success: false, error: error.message }
  }
}

export const updateWhitepaper = (id, data) => updateResource(id, { ...data, type: 'whitepaper' })
export const updateReport = (id, data) => updateResource(id, { ...data, type: 'report' })
export const updateEbook = (id, data) => updateResource(id, { ...data, type: 'ebook' })
export const updateWebinar = (id, data) => updateResource(id, { ...data, type: 'webinar' })

export const getAllPublishedContent = async () => {
  try {
    const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
    const snap = await getDocs(q)
    return snap.docs.map(mapDoc)
  } catch (error) {
    console.error('Error fetching content:', error)
    return []
  }
}

export const getResourceById = async (id) => {
  try {
    const snap = await getDoc(doc(db, COL, id))
    if (!snap.exists()) return null
    return mapDoc(snap)
  } catch (error) {
    console.error('Error fetching resource:', error)
    return null
  }
}

export const getContentByType = async (type) => {
  try {
    const q = query(
      collection(db, COL),
      where('type', '==', type),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(q)
    return snap.docs.map(mapDoc)
  } catch (error) {
    console.error('Error fetching by type:', error)
    return []
  }
}

export const deleteResource = async (id) => {
  try {
    await deleteDoc(doc(db, COL, id))
    return { success: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

export const addLeadSubmission = async (leadData) => {
  try {
    const ref = await addDoc(collection(db, 'leads'), {
      ...leadData,
      submittedAt: serverTimestamp()
    })
    return { success: true, id: ref.id }
  } catch (error) {
    console.error('Error adding lead:', error)
    return { success: false, error: error.message }
  }
}

// Legacy type-scoped aliases kept for compatibility.
export const getWhitepapers = () => getContentByType('whitepaper')
export const getReports = () => getContentByType('report')
export const getEbooks = () => getContentByType('ebook')
export const getWebinars = () => getContentByType('webinar')

export const getContentByTypeLegacy = getContentByType
