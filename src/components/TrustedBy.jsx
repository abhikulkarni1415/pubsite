import React from 'react'
import { company_logos } from '../assets/assets'
import { motion } from "framer-motion";

const TrustedBy = () => {
  return (
    <section className="section-padding container-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-8"
      >
        <div className="flex items-center gap-4 w-full max-w-2xl">
          <div className="flex-1 section-divider" />
          <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest whitespace-nowrap">
            Trusted by enterprises
          </p>
          <div className="flex-1 section-divider" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-300 text-center max-w-xl"
        >
          B2BReports is the choice of{' '}
          <span className="text-primary font-bold">87%</span>{' '}
          of enterprise-size companies globally
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          transition={{ staggerChildren: 0.08 }}
          viewport={{ once: true }}
          className="flex items-center justify-center flex-wrap gap-8 sm:gap-12"
        >
          {company_logos.map((logo, index) => (
            <motion.img
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
              key={index}
              src={logo}
              alt=""
              className="max-h-6 sm:max-h-7 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 dark:invert dark:brightness-200"
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default TrustedBy
