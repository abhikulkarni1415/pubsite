import React from 'react'
import { motion } from 'framer-motion'
import { getResourceTypeIcon, getResourceTypeLabel, formatPublishDate } from '../utils/timeFormatter'
import work_fitness_app from '../assets/work_fitness_app.png'

const ResourceCard = ({ card, imageSrc, onClick, variants }) => {
  const normalizeText = (value = '') => value.replace(/\s+/g, ' ').trim()

  const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

  const formatTitle = (value = '') => {
    const normalized = normalizeText(value)
    if (!normalized) return 'Untitled Resource'

    const isMostlyLowercase = normalized === normalized.toLowerCase()
    if (!isMostlyLowercase) return normalized

    return normalized
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const formatDescription = (value = '') => {
    const normalized = normalizeText(value)
    if (!normalized) {
      return 'Explore actionable insights, trends, and best practices tailored for modern B2B teams.'
    }

    const sentence = normalized.charAt(0).toUpperCase() + normalized.slice(1)
    return /[.!?]$/.test(sentence) ? sentence : `${sentence}.`
  }

  const contentText = formatDescription(stripHtml(card?.description || card?.summary || card?.abstract || ''))
  const displayTitle = formatTitle(card?.title || '')
  const resolvedImage = imageSrc || card?.image || work_fitness_app

  const titleClampStyle = {
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'anywhere',
    wordBreak: 'break-word',
    whiteSpace: 'normal'
  }

  const descriptionClampStyle = {
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'anywhere',
    wordBreak: 'break-word',
    whiteSpace: 'normal'
  }

  return (
    <motion.button
      type="button"
      variants={variants}
      whileHover={{ y: -8, scale: 1.01, transition: { duration: 0.25, ease: 'easeOut' } }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="group relative w-full h-full p-4 md:p-5 gap-0 flex flex-col items-stretch justify-start text-left rounded-3xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="relative h-56 w-full overflow-hidden shrink-0 rounded-2xl border border-gray-200/80 dark:border-gray-700 bg-gray-100/70 dark:bg-gray-900/40 p-4">
        <img
          src={resolvedImage}
          alt={card?.title || 'Resource'}
          className="block h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gray-800/55 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
          <span>{getResourceTypeIcon(card?.type)}</span>
          <span>{getResourceTypeLabel(card?.type)}</span>
        </div>

        <div className="absolute left-1/2 -bottom-4 -translate-x-1/2 h-10 w-10 rounded-md bg-primary text-white flex items-center justify-center shadow-md border-2 border-white dark:border-gray-800">
          <span className="text-base leading-none">{getResourceTypeIcon(card?.type)}</span>
        </div>
      </div>

      <div className="w-full pt-8">
        <h3
          className="min-h-[3.5rem] text-[1.2rem] md:text-[1.32rem] font-semibold text-gray-900 dark:text-white leading-snug break-words group-hover:text-primary transition-colors duration-300 mb-3"
          style={titleClampStyle}
        >
          {displayTitle}
        </h3>

        <p
          className="min-h-[4.75rem] text-base md:text-[1.02rem] text-gray-600 dark:text-gray-300 leading-7 break-words whitespace-normal"
          style={descriptionClampStyle}
        >
          {contentText}
        </p>

        {card?.publishDate && (
          <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
            Published: {formatPublishDate(card.publishDate)}
          </p>
        )}

        <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <span>View Details</span>
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.button>
  )
}

export default ResourceCard
