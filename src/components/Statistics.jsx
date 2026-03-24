import React from 'react'
import { motion } from "framer-motion";

const Statistics = () => {
  const stats = [
    {
      id: 1,
      number: "79+",
      label: "HAPPY CLIENTS"
    },
    {
      id: 2,
      number: "521+",
      label: "PROJECTS"
    },
    {
      id: 3,
      number: "1463+",
      label: "HOURS OF SUPPORT"
    },
    {
      id: 4,
      number: "100+",
      label: "EFFICIENT TEAM MEMBERS"
    }
  ];

  return (
    <div id='statistics' className='flex flex-col items-center gap-12 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 w-full overflow-hidden text-gray-700 dark:text-white bg-white dark:bg-[#2B2340] transition-colors'>
      <div className='flex flex-col lg:flex-row items-center justify-between gap-12 w-full'>
        {/* Left Side - Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className='flex-1 text-center lg:text-left'
        >
          <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-medium leading-tight'>
            We Deliver <span className='bg-gradient-to-r from-[#D4A5C2] to-[#B8A9D9] bg-clip-text text-transparent'>Increase Profitability</span><br />
            <span className='bg-gradient-to-r from-[#D4A5C2] to-[#B8A9D9] bg-clip-text text-transparent'>And Cost</span> Optimization.
          </h1>
        </motion.div>

        {/* Right Side - Stats Grid */}
        <div className='flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-6'>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08 }}
              className='relative bg-gradient-to-br from-[#B8A9D9] to-[#D4A5C2] rounded-2xl p-8 sm:p-10 text-white overflow-hidden group hover:shadow-2xl transition-all duration-300 cursor-pointer'
            >
              {/* Animated dots background */}
              <div className='absolute inset-0 opacity-20'>
                <div className='absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-white'></div>
                <div className='absolute top-8 right-6 w-1 h-1 rounded-full bg-white'></div>
                <div className='absolute bottom-8 left-8 w-1 h-1 rounded-full bg-white'></div>
                <div className='absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-white'></div>
                <div className='absolute top-1/2 left-1/3 w-1 h-1 rounded-full bg-white'></div>
                <div className='absolute top-1/4 right-1/4 w-1 h-1 rounded-full bg-white'></div>
                <div className='absolute bottom-1/3 right-1/3 w-1 h-1 rounded-full bg-white'></div>
              </div>

              <div className='relative z-10'>
                <p className='text-4xl sm:text-5xl font-bold mb-3'>
                  {stat.number}
                </p>
                <p className='text-sm sm:text-base font-medium opacity-90 tracking-wider'>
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
