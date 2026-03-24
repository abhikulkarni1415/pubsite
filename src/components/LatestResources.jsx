import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import { getAllPublishedContent } from '../utils/dataManager';
import { getBlobUrl } from '../utils/fileStorage';
import ResourceCard from './ResourceCard';

const LatestResources = () => {
  const navigate = useNavigate();
  const [latestCards, setLatestCards] = useState([]);
  const [cardImages, setCardImages] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch latest published content from localStorage
  useEffect(() => {
    const content = getAllPublishedContent();
    // Sort by createdAt in descending order and get top 9
    const sorted = [...content].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const latest = sorted.slice(0, 9);
    setLatestCards(latest);
    
    // Load cover images for latest cards
    latest.forEach(item => {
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

  // Auto-rotate carousel
  useEffect(() => {
    if (latestCards.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 3) % latestCards.length);
    }, 6000); // Change slide every 6 seconds
    
    return () => clearInterval(interval);
  }, [latestCards.length]);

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

  // Show component only if there are resources
  if (latestCards.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden pt-12 pb-6 md:pt-16 md:pb-8 bg-gray-50 dark:bg-gray-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs md:text-sm font-semibold uppercase tracking-wide text-primary mb-4">
            Newly Published
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-5 tracking-tight">
            Latest Resources
          </h2>
          <p className="text-base md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover the newest B2B marketing insights, reports, and webinars to keep your strategy ahead of the curve.
          </p>
        </motion.div>

        {/* Carousel Card */}
        <div className='w-full flex flex-col items-center'>
          <div className='w-full rounded-3xl border border-gray-200/70 dark:border-gray-700/70 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-3 md:p-5'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'
              >
                {[0, 1, 2].map((offset) => {
                  const cardIndex = (currentIndex + offset) % latestCards.length;
                  const card = latestCards[cardIndex];
                  
                  return (
                    <ResourceCard
                      key={card.id}
                      variants={cardVariants}
                      card={card}
                      imageSrc={cardImages[card.id] || card.image}
                      onClick={() => navigate(`/resource/${card.id}`)}
                    />
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className='flex items-center justify-center gap-3 mt-7'>
            {[...Array(Math.ceil(latestCards.length / 3))].map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index * 3)}
                className={`h-2.5 rounded-full transition-all ${
                  index === Math.floor(currentIndex / 3)
                    ? 'w-8 bg-primary' 
                    : 'w-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-primary/70'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestResources;
