import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";
import work_fitness_app from "../assets/work_fitness_app.png";
import { getAllPublishedContent } from '../utils/dataManager';
import { getBlobUrl } from '../utils/fileStorage';
import ResourceCard from './ResourceCard';

export const cardData = [
  {
    id: 1,
    title: "Modern Interior",
    description: "Beautiful modern interior design ideas.",
    image: work_fitness_app,
  },
  {
    id: 2,
    title: "Living Room",
    description: "Stylish and comfortable living rooms.",
    image: work_fitness_app,
  },
  {
    id: 3,
    title: "Bedroom Design",
    description: "Elegant bedroom inspirations.",
    image: work_fitness_app,
  },
  {
    id: 4,
    title: "Kitchen Setup",
    description: "Modern kitchen layouts and designs.",
    image: work_fitness_app,
  },
  {
    id: 5,
    title: "Office Space",
    description: "Creative office interior solutions.",
    image: work_fitness_app,
  },
  {
    id: 6,
    title: "Luxury Home",
    description: "Premium luxury home interiors.",
    image: work_fitness_app,
  },
];

const ExplorePage = () => {
  const navigate = useNavigate();
  const [allContent, setAllContent] = useState([]);
  const [cardImages, setCardImages] = useState({});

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

  // Sort by createdAt (newest first)
  const sortedContent = [...allContent].sort((a, b) => 
    new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );
  
  const displayCards = sortedContent.length > 0 ? sortedContent : cardData;
  
  // Animation variants for stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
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
    <section className="container-custom pt-6 pb-12 md:pt-8 md:pb-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
          Explore Our Resources
        </h2>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Discover curated B2B marketing resources and insights to accelerate your growth.
        </p>
      </motion.div>

      {/* Cards Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {displayCards.slice(0, 6).map((card) => (
          <ResourceCard
            key={card.id}
            variants={cardVariants}
            card={card}
            imageSrc={cardImages[card.id] || card.image || work_fitness_app}
            onClick={() => window.open(`/resource/${card.id}`, '_blank', 'noopener,noreferrer')}
          />
        ))}
      </motion.div>

      {/* Explore All Button with Animation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="flex justify-center mt-16"
      >
        <button
          onClick={() => {
            navigate('/explore');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="btn btn-primary btn-lg group"
        >
          Explore All Resources
          <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </motion.div>

    </section>
  );
};

export default ExplorePage;