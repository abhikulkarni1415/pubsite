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

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.length)
    }, 5000) // Change slide every 5 seconds
    
    return () => clearInterval(interval)
  }, [reviewsData.length])

  return (
    <div id='reviews' className='flex flex-col items-center gap-12 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 w-full overflow-hidden text-gray-700 dark:text-white bg-white dark:bg-[#2B2340] transition-colors'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className='text-center max-w-3xl'
      >
        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-8'>
          Discover <span className='bg-gradient-to-r from-[#D4A5C2] to-[#B8A9D9] bg-clip-text text-transparent'>What We Can Do</span><br /> For Your Organization.
        </h1>
      </motion.div>

      <div className='w-full flex flex-col items-center'>
        <div className='w-full max-w-4xl'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className='bg-gradient-to-br from-white to-[#FAF5FC] dark:from-[#2B2340] dark:to-[#1a1628] rounded-2xl p-8 sm:p-12 border border-[#E8D5F2] dark:border-[#5A4A75] shadow-lg dark:shadow-[#B8A9D9]/20 hover:shadow-xl hover:dark:shadow-[#B8A9D9]/30 transition-all duration-300 cursor-pointer'
            >
              <div className='mb-8 text-center'>
                <h3 className='text-3xl sm:text-4xl font-medium bg-gradient-to-r from-[#D4A5C2] to-[#B8A9D9] bg-clip-text text-transparent mb-4'>
                  {reviewsData[currentIndex].title}
                </h3>
                <p className='text-lg sm:text-xl font-semibold text-[#7A6A99] dark:text-[#D4A5C2] mb-6'>
                  {reviewsData[currentIndex].subtitle}
                </p>
              </div>

              <p className='text-base sm:text-lg text-[#7A6A99] dark:text-[#D4A5C2]/80 leading-relaxed text-center'>
                {reviewsData[currentIndex].description.join(' ')}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className='flex items-center justify-center gap-3 mt-8'>
          {reviewsData.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentIndex 
                  ? 'w-8 bg-[#B8A9D9]' 
                  : 'w-3 bg-[#E8D5F2] dark:bg-[#5A4A75] hover:bg-[#C5B5E8] dark:hover:bg-[#6B5A8F]'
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
