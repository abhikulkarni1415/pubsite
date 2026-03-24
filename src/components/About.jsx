import React from "react";
import assets from "../assets/assets";
import { motion } from "framer-motion";

const About = () => {
  const reasons = [
    {
      icon: "✏️",
      title: "Try Before You Commit",
      description: "We offer risk-free onboarding to make sure you're fully confident in our methods and approach from day one.",
    },
    {
      icon: "📋",
      title: "Sales Growth Playbook",
      description: "Leverage our proven strategies to craft a value story that sets you apart from the competition.",
    },
    {
      icon: "⚡",
      title: "Rapid Launch & Results",
      description: "We kickstart your outbound sales campaign in under 7 days—because fast growth needs fast execution.",
    },
    {
      icon: "🚀",
      title: "Motivated Sales Team",
      description: "Our reps enjoy rewarding careers with real opportunities for growth—driven, focused, and hungry to succeed.",
    },
    {
      icon: "📈",
      title: "Let the Numbers Speak",
      description: "On average, our clients see over 16% YoY growth after partnering with us. The results speak for themselves.",
    },
    {
      icon: "👥",
      title: "Dedicated Team Model",
      description: "Instead of hiring just one SDR, you get a full team of specialists across B2B sales and marketing disciplines.",
    },
  ];

  return (
    <div className="relative bg-white dark:bg-[#2B2340] transition-colors overflow-hidden">
      {/* About Us Header Section - Similar to Hero */}
      <div className='flex flex-col items-center py-4 px-0 text-center w-full overflow-hidden'>
        <div className="relative w-full flex flex-col items-center justify-center">
          <div className="w-full py-6 px-4 sm:px-12 lg:px-24 xl:px-40 bg-gradient-to-r from-[#E8D5F2] via-[#F0D5E8] to-[#D4A5C2] dark:from-[#5A4A75]/30 dark:via-[#6B5A8F]/30 dark:to-[#7A6A99]/30 rounded-2xl border border-[#D4A5C2] dark:border-[#5A4A75]/50 shadow-lg dark:shadow-lg dark:shadow-[#B8A9D9]/10 flex flex-col items-center justify-center gap-3 transition-all mx-4 sm:mx-12 lg:mx-24 xl:mx-40">
            <h1 className='text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-medium leading-tight max-w-4xl text-gray-900 dark:text-white'>
              <span className='bg-gradient-to-r from-[#D4A5C2] to-[#B8A9D9] bg-clip-text text-transparent'>About Us</span>
            </h1>

            <p className='text-xs sm:text-sm font-medium text-[#7A6A99] dark:text-[#D4A5C2] max-w-3xl'>
              Delivering proven lead, appointment, and demand generation solutions to businesses across the world.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <motion.section
        initial={{ opacity: 1, y: 0 }}
        className="px-4 sm:px-12 lg:px-24 xl:px-40 py-12 sm:py-16"
      >
        <h2 className="text-center text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          WHY CHOOSE US
        </h2>
        <p className="text-center text-[#7A6A99] dark:text-[#D4A5C2] mb-16 max-w-2xl mx-auto">
          We combine proven strategies with a dedicated team model to deliver exceptional results for your business.
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.06 }}
              className="bg-white dark:bg-[#2B2340] rounded-xl p-8 border border-[#E8D5F2] dark:border-[#5A4A75] shadow-lg dark:shadow-lg dark:shadow-[#B8A9D9]/20 hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="text-5xl mb-6">{reason.icon}</div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#B8A9D9] dark:text-[#D4A5C2] mb-4">{reason.title}</h3>

              {/* Description */}
              <p className="text-[#7A6A99] dark:text-[#D4A5C2] leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Vision Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-4 sm:px-12 lg:px-24 xl:px-40 py-20 sm:py-32 bg-gradient-to-b from-transparent via-[#E8D5F2]/20 to-transparent dark:via-[#5A4A75]/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-full h-full bg-gradient-to-br from-[#D4A5C2] via-[#B8A9D9] to-[#C5B5E8] rounded-3xl shadow-2xl dark:shadow-lg dark:shadow-[#8B7BA8]/30"
                >
                  <div className="w-full h-full flex items-center justify-center text-7xl relative overflow-hidden">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 flex items-center justify-center opacity-20"
                    >
                      🧠
                    </motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="text-6xl"
                    >
                      ⚡
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                <span className="bg-gradient-to-r from-[#D4A5C2] to-[#B8A9D9] bg-clip-text text-transparent">
                  The Strategy Can Shift,
                </span>
                <br />
                <span className="text-gray-900 dark:text-white">But The Vision Stays Firm.</span>
              </h2>
              <p className="text-lg text-[#7A6A99] dark:text-[#D4A5C2] mb-6 leading-relaxed">
                We are a global sales enablement partner that specializes in executing high-impact Sales and Marketing programs. We leverage cutting-edge technology and proven methodologies to accelerate profitable revenue growth for our clients worldwide.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Our vision remains constant: to empower businesses with the strategies, tools, and dedicated expertise needed to transform their sales operations and achieve sustainable growth in an ever-evolving market.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Vision & Mission Cards Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-4 sm:px-12 lg:px-24 xl:px-40 py-16 sm:py-20 pb-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 sm:p-10 shadow-lg hover:shadow-xl dark:shadow-lg dark:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
              Vision
            </h3>
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              To become a trusted and preferred partner for our clients—enabling them to achieve their business objectives through consistently high-quality and impactful deliverables.
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 sm:p-10 shadow-lg hover:shadow-xl dark:shadow-lg dark:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
              Mission
            </h3>
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              To leverage the best-in-class processes and technology to deliver on our promises and meet 100% of our Service Level Agreements—every time.
            </p>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;
