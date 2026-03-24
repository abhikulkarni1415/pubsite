import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "framer-motion";

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const reviewsData = [
    {
      id: 1,
      title: "Demand Generation",
      subtitle: "We Turn Strategy Into Pipeline",
      description: [
        "Your lead gen and content syndication efforts aren't translating into real customers.",
        "The prospects you invite to your events just aren't showing up.",
        "Your sales team has plenty of free time — but not enough qualified, ready-to-talk leads.",
        "And your data? Outdated or just irrelevant."
      ]
    },
    {
      id: 2,
      title: "Appointment Generation",
      subtitle: "Higher Quality Leads, Lower Cost",
      description: [
        "Attract prospects who are genuinely interested in your solution.",
        "Reduce time spent on qualification and follow-ups.",
        "Improve conversion rates with targeted, relevant outreach.",
        "Build a sustainable, scalable lead generation engine."
      ]
    },
    {
      id: 3,
      title: "Lead Generation",
      subtitle: "Equip Your Team for Success",
      description: [
        "Provide sales teams with the insights they need to close deals.",
        "Streamline the handoff between marketing and sales.",
        "Enable faster deal cycles with better lead intelligence.",
        "Create predictable revenue growth through alignment."
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [reviewsData.length])

  return (
    <div id='reviews' className='section-padding container-custom w-full overflow-hidden text-gray-700 dark:text-white bg-white dark:bg-gray-900 transition-colors'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className='text-center max-w-3xl mx-auto mb-12'
      >
        <span className="section-badge">What We Do</span>
        <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white'>
          Discover <span className='gradient-text'>What We Can Do</span>
          <br />For Your Organization.
        </h2>
      </motion.div>

      <div className='w-full flex flex-col items-center'>
        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {reviewsData.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => setCurrentIndex(index)}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {item.title}
            </motion.button>
          ))}
        </div>

        <div className='w-full max-w-4xl'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className='card card-padding-lg bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg'
            >
              <div className='mb-6 text-center'>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className='text-2xl sm:text-3xl font-bold text-primary mb-2'>
                  {reviewsData[currentIndex].title}
                </h3>
                <p className='text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300'>
                  {reviewsData[currentIndex].subtitle}
                </p>
              </div>

              <ul className='space-y-3'>
                {reviewsData[currentIndex].description.map((point, i) => (
                  <li key={i} className='flex items-start gap-3'>
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className='text-base text-gray-600 dark:text-gray-300 leading-relaxed'>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className='flex items-center justify-center gap-3 mt-8'>
          {reviewsData.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentIndex 
                  ? 'w-8 bg-primary' 
                  : 'w-2.5 bg-gray-300 dark:bg-gray-600 hover:bg-primary/60'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reviews
