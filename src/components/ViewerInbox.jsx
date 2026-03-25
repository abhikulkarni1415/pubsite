import React, { useEffect, useMemo, useState } from 'react'
import { collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase/config'
import toast from 'react-hot-toast'

const SOURCES = [
  { key: 'newsletter_subscriptions', label: 'Subscribe' },
  { key: 'unsubscribe_requests', label: 'Unsubscribe' },
  { key: 'privacy_data_requests', label: 'Do Not Sell My Data' },
  { key: 'contacts', label: 'Contact Us' },
]

const formatTimestamp = (value) => {
  const date = value?.toDate?.() || (value ? new Date(value) : null)
  if (!date || Number.isNaN(date.getTime())) return 'N/A'
  return date.toLocaleString()
}

const getPrimaryText = (item) => {
  if (item.sourceKey === 'newsletter_subscriptions') return item.data.email || 'No email'
  if (item.sourceKey === 'unsubscribe_requests') return item.data.email || 'No email'
  if (item.sourceKey === 'privacy_data_requests') return `${item.data.firstName || ''} ${item.data.lastName || ''}`.trim() || item.data.businessEmail || 'No name'
  if (item.sourceKey === 'contacts') return item.data.name || item.data.email || 'No name'
  return 'Submission'
}

const getSecondaryText = (item) => {
  if (item.sourceKey === 'newsletter_subscriptions') return 'Newsletter subscription'
  if (item.sourceKey === 'unsubscribe_requests') return item.data.reason || 'Unsubscribe request'
  if (item.sourceKey === 'privacy_data_requests') return item.data.requestDetails || 'Privacy data request'
  if (item.sourceKey === 'contacts') return item.data.message || 'Contact message'
  return ''
}

const ViewerInbox = () => {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState('')

  const loadEntries = async () => {
    try {
      setLoading(true)
      const results = await Promise.all(
        SOURCES.map(async (source) => {
          const q = query(collection(db, source.key), orderBy('timestamp', 'desc'))
          const snap = await getDocs(q)
          return snap.docs.map((docSnap) => ({
            id: docSnap.id,
            sourceKey: source.key,
            sourceLabel: source.label,
            data: docSnap.data(),
          }))
        })
      )

      const merged = results.flat().sort((a, b) => {
        const at = a.data?.timestamp?.toMillis?.() || 0
        const bt = b.data?.timestamp?.toMillis?.() || 0
        return bt - at
      })

      setEntries(merged)
    } catch (error) {
      console.error('Failed loading viewer entries', error)
      toast.error('Failed to load viewer submissions')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEntries()
  }, [])

  const counts = useMemo(() => {
    return SOURCES.reduce((acc, source) => {
      acc[source.key] = entries.filter((entry) => entry.sourceKey === source.key).length
      return acc
    }, {})
  }, [entries])

  const handleDelete = async (entry) => {
    const ok = window.confirm(`Remove this ${entry.sourceLabel} entry?`)
    if (!ok) return

    try {
      setDeletingId(`${entry.sourceKey}:${entry.id}`)
      await deleteDoc(doc(db, entry.sourceKey, entry.id))
      setEntries((prev) => prev.filter((item) => !(item.id === entry.id && item.sourceKey === entry.sourceKey)))
      toast.success('Entry removed')
    } catch (error) {
      console.error('Delete failed', error)
      toast.error('Failed to remove entry')
    } finally {
      setDeletingId('')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Viewer Inbox</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Review and remove viewer submissions from Subscribe, Unsubscribe, Do Not Sell My Data, and Contact Us forms.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {SOURCES.map((source) => (
            <div key={source.key} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
              <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{source.label}</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900 dark:text-white">{counts[source.key] || 0}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
          {loading ? (
            <div className="p-8 text-sm text-gray-600 dark:text-gray-400">Loading submissions...</div>
          ) : entries.length === 0 ? (
            <div className="p-8 text-sm text-gray-600 dark:text-gray-400">No submissions yet.</div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-800">
              {entries.map((entry) => {
                const rowId = `${entry.sourceKey}:${entry.id}`
                return (
                  <div key={rowId} className="p-4 sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="mb-1 flex items-center gap-2">
                          <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                            {entry.sourceLabel}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{formatTimestamp(entry.data.timestamp)}</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white break-words">{getPrimaryText(entry)}</p>
                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 break-words">{getSecondaryText(entry)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry)}
                        disabled={deletingId === rowId}
                        className="inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-70"
                      >
                        {deletingId === rowId ? 'Removing...' : 'Remove'}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ViewerInbox
