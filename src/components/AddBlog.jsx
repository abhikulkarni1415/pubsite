import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const cards = [
  {
    id: 'whitepaper',
    title: 'White Paper',
    desc: 'Publish a comprehensive, research-driven white paper that showcases insights, methodology, and recommendations for industry professionals.',
    to: '/publish/whitepaper'
  },
  {
    id: 'webinar',
    title: 'Webinar',
    desc: 'Share an upcoming or recorded webinar — include speakers, agenda, and registration or replay details.',
    to: '/publish/webinar'
  },
  {
    id: 'report',
    title: 'Report',
    desc: 'Add a data-backed report with executive summary, findings, and actionable takeaways for readers.',
    to: '/publish/report'
  },
  {
    id: 'ebook',
    title: 'EBook',
    desc: 'Create an eBook entry — perfect for multi-chapter guides, extended tutorials, or downloadable lead magnets.',
    to: '/publish/ebook'
  }
]

const getCardIcon = (id) => {
  const baseClass = 'h-6 w-6 text-primary'

  switch (id) {
    case 'whitepaper':
      return (
        <svg viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
          <path d="M14 3v5h5" />
          <path d="M8 13h8" />
          <path d="M8 17h6" />
        </svg>
      )
    case 'webinar':
      return (
        <svg viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="12" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
          <path d="M10 9l5 3-5 3z" />
        </svg>
      )
    case 'report':
      return (
        <svg viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
          <path d="M4 20h16" />
          <path d="M8 10h8" />
          <path d="M8 14h6" />
        </svg>
      )
    case 'ebook':
      return (
        <svg viewBox="0 0 24 24" className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 5a2 2 0 0 1 2-2h11a3 3 0 0 1 3 3v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
          <path d="M6 3v16" />
          <path d="M9 8h7" />
          <path d="M9 12h7" />
        </svg>
      )
    default:
      return null
  }
}

const AddBlog = () => {
  const navigate = useNavigate()

  const handleTypeChange = (e) => {
    const selected = cards.find(c => c.id === e.target.value)
    if (selected) navigate(selected.to)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-badge">Admin Panel</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            What do you want to publish?
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Choose a content type below. Each option opens a dedicated form to enter metadata, upload files, and add descriptions tailored to that asset type.
          </p>
        </div>

        {/* Quick-select dropdown */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">Quick select type:</label>
          <select
            defaultValue=""
            onChange={handleTypeChange}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
          >
            <option value="" disabled>Select asset type…</option>
            {cards.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {cards.map(card => (
            <Link key={card.id} to={card.to} className="block group">
              <div className="card card-padding bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm group-hover:shadow-xl group-hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col items-center text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  {getCardIcon(card.id)}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                  {card.desc}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-primary font-semibold group-hover:gap-3 transition-all duration-200">
                  Create {card.title}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AddBlog