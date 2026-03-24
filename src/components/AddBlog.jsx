import React from 'react'
import { Link } from 'react-router-dom'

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
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-semibold">What do you want to publish?</h1>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">Choose a content type below and provide the details on the next page. Each option opens a dedicated form to enter metadata, upload files, and add descriptions tailored to that asset type.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map(card => (
          <Link key={card.id} to={card.to} className="block">
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer h-full text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                {getCardIcon(card.id)}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center">{card.title}</h3>
              <p className="text-gray-600 mt-2">{card.desc}</p>
              <div className="mt-4 text-sm text-primary font-medium">Create {card.title}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default AddBlog