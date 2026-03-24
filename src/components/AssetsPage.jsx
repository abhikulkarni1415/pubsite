import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cardData } from './ExplorePage'
import { getAllPublishedContent } from '../utils/dataManager'
import { getBlobUrl } from '../utils/fileStorage'
import ResourceCard from './ResourceCard'

const typeMap = {
  'white-paper': 'whitepaper',
  whitepaper: 'whitepaper',
  webinar: 'webinar',
  report: 'report',
  ebook: 'ebook'
}

const labelMap = {
  whitepaper: 'White Papers',
  webinar: 'Webinars',
  report: 'Reports',
  ebook: 'EBooks'
}

const AssetsPage = () => {
  const navigate = useNavigate()
  const { assetType } = useParams()
  const [allContent, setAllContent] = useState([])
  const [cardImages, setCardImages] = useState({})

  const normalizedType = useMemo(() => typeMap[assetType], [assetType])

  useEffect(() => {
    const content = getAllPublishedContent()
    setAllContent(content)

    content.forEach(item => {
      if (item.coverFileId) {
        getBlobUrl(item.coverFileId)
          .then(url => {
            setCardImages(prev => ({
              ...prev,
              [item.id]: url
            }))
          })
          .catch(err => {
            console.error(`Error loading image for ${item.id}:`, err)
          })
      }
    })
  }, [])

  const filteredContent = normalizedType
    ? allContent.filter(item => item.type === normalizedType)
    : []

  const sortedContent = [...filteredContent].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  )

  const displayCards = sortedContent.length > 0 ? sortedContent : []

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {labelMap[normalizedType] || 'Resources'}
          </span>
        </h2>
      </motion.div>

      {displayCards.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">📦</div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">No resources yet</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            There are no items in this asset type right now.
          </p>
          <button
            onClick={() => navigate('/explore')}
            className="mt-6 btn btn-primary btn-md"
          >
            Browse All Resources
          </button>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          {displayCards.map(card => (
            <ResourceCard
              key={card.id}
              variants={cardVariants}
              card={card}
              imageSrc={cardImages[card.id] || card.image || cardData[0]?.image}
              onClick={() => navigate(`/resource/${card.id}`)}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}

export default AssetsPage
