import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "framer-motion";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonialsData = [
    {
      id: 1,
      text: "Intentive Media truly understands how to bridge the gap between marketing and sales. Their data-driven approach and flawless execution helped us optimize our funnel from awareness to conversion. The professionalism and clarity they bring to every project make them a trusted growth partner",
      name: "Rahul Sinha",
      position: "VP of Growth",
      initials: "RS"
    },
    {
      id: 2,
      text: "Working with this team has been transformative for our business. Their strategic insights and dedicated support have significantly improved our lead generation and conversion rates. We couldn't ask for a better partner in our growth journey.",
      name: "Sarah Johnson",
      position: "Chief Marketing Officer",
      initials: "SJ"
    },
    {
      id: 3,
      text: "The level of professionalism and attention to detail is outstanding. They took time to understand our business goals and delivered results that exceeded our expectations. Highly recommend to anyone looking for a reliable growth partner.",
      name: "Michael Chen",
      position: "Founder & CEO",
      initials: "MC"
    }
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length)
    }, 6000) // Change slide every 6 seconds
    
    return () => clearInterval(interval)
  }, [testimonialsData.length])

  return (
    <div id='testimonials' className='section-padding container-custom w-full overflow-hidden text-gray-700 dark:text-white bg-white dark:bg-gray-900 transition-colors'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className='text-center max-w-3xl mx-auto'
      >
        <h2 className='text-h2 leading-tight mb-8'>
          What Our <span className='text-primary'>Clients</span> Say
        </h2>
      </motion.div>

      <div className='w-full flex flex-col items-center'>
        <div className='w-full max-w-3xl card card-padding-lg'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className='flex flex-col items-center text-center gap-8'
            >
              {/* Profile Avatar */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className='w-20 h-20 rounded-full bg-gradient-to-br from-primary-light to-primary/20 flex items-center justify-center border-4 border-primary/30'
              >
                <div className='flex flex-col items-center'>
                  <div className='w-6 h-6 rounded-full bg-secondary'></div>
                  <div className='w-8 h-4 rounded-full bg-secondary mt-1'></div>
                </div>
              </motion.div>

              {/* Testimonial Text */}
              <p className='text-body-lg text-gray-600 dark:text-gray-300 leading-relaxed italic max-w-2xl'>
                "{testimonialsData[currentIndex].text}"
              </p>

              {/* Name and Position */}
              <div className='flex flex-col items-center gap-1'>
                <h3 className='text-xl font-semibold text-gray-900 dark:text-white'>
                  {testimonialsData[currentIndex].name}
                </h3>
                <p className='text-sm text-gray-500 dark:text-gray-400'>
                  {testimonialsData[currentIndex].position}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className='flex items-center justify-center gap-3 mt-12'>
          {testimonialsData.map((_, index) => (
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

export default Testimonials
