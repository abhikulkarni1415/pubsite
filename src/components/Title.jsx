import React from 'react'
import { motion } from "framer-motion";

const Title = ({title, desc}) => {
  return (
    <div className="text-center mb-16">
      <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6}}
      viewport={{once: true}}
      className='text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight'>{title}</motion.h2>
      <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2}}
      viewport={{once: true}}
      className='max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed'>{desc}</motion.p>
    </div>
  )
}

export default Title
