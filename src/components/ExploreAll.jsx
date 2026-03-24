import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Pagination } from '@mui/material'
import { motion } from 'framer-motion'
import { cardData } from './ExplorePage'
import { getAllPublishedContent } from '../utils/dataManager'
import { getBlobUrl } from '../utils/fileStorage'
import ResourceCard from './ResourceCard'

const ExploreAll = () => {
  const navigate = useNavigate()
  const itemsPerPage = 9 // 3 columns x 3 rows
  const [page, setPage] = useState(1)
  const [allContent, setAllContent] = useState([])
  const [cardImages, setCardImages] = useState({})

  // Fetch published content from localStorage
  useEffect(() => {
    const content = getAllPublishedContent();
    setAllContent(content);
    
    // Load cover images for all published content
    content.forEach(item => {
      if (item.coverFileId) {
        getBlobUrl(item.coverFileId).then(url => {
          setCardImages(prev => ({
            ...prev,
            [item.id]: url
          }));
        }).catch(err => {
          console.error(`Error loading image for ${item.id}:`, err);
        });
      }
    });
  }, []);

  // Combine default cards with published content and sort by date (newest first)
  const sortedContent = allContent.length > 0 
    ? [...allContent].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    : cardData;
  
  const displayCards = sortedContent;
  const pageCount = Math.max(1, Math.ceil(displayCards.length / itemsPerPage))

  const handleChange = (event, value) => {
    setPage(value)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const start = (page - 1) * itemsPerPage
  const visible = displayCards.slice(start, start + itemsPerPage)

  // Animation variants for stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative overflow-hidden py-14 md:py-20 bg-gray-50 dark:bg-gray-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs md:text-sm font-semibold uppercase tracking-wide text-primary mb-4">
            Complete Library
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-5 tracking-tight">
            All Resources
          </h2>
          <p className="text-base md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Browse all curated B2B marketing resources and insights.
          </p>
        </motion.div>

        <div className="w-full rounded-3xl border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-3 md:p-5">
          {/* Cards Grid */}
          <motion.div 
            key={page}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {visible.map((card) => (
              <ResourceCard
                key={card.id}
                variants={cardVariants}
                card={card}
                imageSrc={cardImages[card.id] || card.image || cardData[0]?.image}
                onClick={() => window.open(`/resource/${card.id}`, '_blank', 'noopener,noreferrer')}
              />
            ))}
          </motion.div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-10 md:mt-12">
          <Box>
            <Pagination 
              count={pageCount} 
              page={page} 
              onChange={handleChange} 
              color="primary"
              size="large"
              className="dark:text-white"
            />
          </Box>
        </div>
      </div>
    </section>
  )
}

export default ExploreAll
