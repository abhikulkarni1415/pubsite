import React from 'react'
import { motion } from "framer-motion";

const Statistics = () => {
  const stats = [
    {
      id: 1,
      number: "79+",
      label: "Happy Clients",
      icon: "😊"
    },
    {
      id: 2,
      number: "521+",
      label: "Projects Delivered",
      icon: "🚀"
    },
    {
      id: 3,
      number: "1463+",
      label: "Hours of Support",
      icon: "🕐"
    },
    {
      id: 4,
      number: "100+",
      label: "Team Members",
      icon: "👥"
    }
  ];

  return (
    <div id='statistics' className='section-padding container-custom w-full overflow-hidden text-gray-700 dark:text-white bg-white dark:bg-gray-900 transition-colors'>
      <div className='flex flex-col lg:flex-row items-center justify-between gap-12 w-full'>
        {/* Left Side - Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className='flex-1 text-center lg:text-left'
        >
          <span className="section-badge">Our Impact</span>
          <h2 className='text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white'>
            We Deliver{' '}
            <span className='gradient-text'>Increased Profitability</span>
            <br />
            And Cost Optimization.
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-md lg:max-w-none">
            Proven results backed by data and trusted by enterprises worldwide.
          </p>
        </motion.div>

        {/* Right Side - Stats Grid */}
        <div className='flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-5'>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
              className='stat-card group'
            >
              {/* Subtle pattern */}
              <div className='absolute inset-0 opacity-10 pointer-events-none'>
                <div className='absolute top-3 right-3 w-16 h-16 rounded-full border-2 border-white'></div>
                <div className='absolute bottom-3 left-3 w-10 h-10 rounded-full border border-white'></div>
                <div className='absolute top-1/2 right-6 w-2 h-2 rounded-full bg-white'></div>
                <div className='absolute bottom-6 right-12 w-1.5 h-1.5 rounded-full bg-white'></div>
              </div>

              <div className='relative z-10 flex flex-col gap-1'>
                <span className="text-2xl mb-1">{stat.icon}</span>
                <p className='text-4xl sm:text-5xl font-bold tracking-tight'>
                  {stat.number}
                </p>
                <p className='text-sm sm:text-base font-medium opacity-85 tracking-wide'>
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Statistics
