import React from "react";
import { Link } from "react-router-dom";
import assets from "../assets/assets";
import { motion } from "framer-motion";

const Footer = ({ theme, onContactClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
    >
      {/* Footer Main Content */}
      <div className="container-custom pt-12 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-12 mb-8">
          {/* Brand Section - Left */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-5 flex-shrink-0"
          >
            <img
              src={assets.LeadWisdomLogo}
              alt="LeadWisdom Logo"
              className="h-10"
            />
            <p className="text-base text-gray-600 dark:text-gray-400 max-w-xs leading-relaxed">
              Lead Wisdom Solutions is led by seasoned professionals with over 18 years of combined experience across Sales, Marketing, Sales Operations, and executing high-performing Demand & Lead Generation programs.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition"
                aria-label="LinkedIn"
              >
                <span className="text-sm font-semibold">in</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition"
                aria-label="Email"
              >
                <span className="text-sm font-semibold">@</span>
              </a>
            </div>
          </motion.div>

          {/* Middle Section - Quick Links */}
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true }}
            className="lg:pl-6"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-base text-gray-600 dark:text-gray-400">
              <li>
                <a href="#hero" className="hover:text-primary transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition">
                  About
                </a>
              </li>
              <li>
                <button onClick={onContactClick} className="hover:text-primary transition text-left">
                  Contact Us
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Asset Types */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:pl-6"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
              Asset Types
            </h3>
            <ul className="space-y-3 text-base text-gray-600 dark:text-gray-400">
              <li>
                <Link to="/assets/white-paper" className="hover:text-primary transition">
                  White paper
                </Link>
              </li>
              <li>
                <Link to="/assets/webinar" className="hover:text-primary transition">
                  Webinar
                </Link>
              </li>
              <li>
                <Link to="/assets/report" className="hover:text-primary transition">
                  Report
                </Link>
              </li>
              <li>
                <Link to="/assets/ebook" className="hover:text-primary transition">
                  eBook
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Our Address - Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            viewport={{ once: true }}
            className="text-right flex-shrink-0"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
              Our Address
            </h3>
            <div className="space-y-6">
              {/* Paris Office */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-base mb-2">
                  Paris
                </h4>
                <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  8 rue Pasteur,<br />
                  Ferrières-en-Brie 77164
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  📞 +33 3375504829
                </p>
              </div>
              {/* India Office */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-base mb-2">
                  India
                </h4>
                <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                  45/3, Mahatma Gandhi Rd,<br />
                  Bengaluru, Karnataka 560025
                </p>
                <p className="text-base text-gray-600 dark:text-gray-400 mt-2">
                  📞 +91 9766598726
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <hr className="border-gray-300 dark:border-gray-600" />
      </div>

      {/* footer bottom */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="py-4 text-center text-sm text-gray-600 dark:text-gray-400"
      >
        <p>
          © Copyright 2026 | 
          <Link to="/" className="text-primary hover:text-primary-hover transition ml-1 mr-1 font-semibold">
            Lead Wisdom Solutions
          </Link>
          | All Rights Reserved | 
          <Link to="/privacy-policy" className="text-primary hover:text-primary-hover transition ml-1 font-semibold underline">
            Privacy Policy
          </Link>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Footer;

{
  /* <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
                <div className="md:max-w-96">
                    <img className="h-9" src={assets.logo} alt="dummyLogoDark" />
                    <p className="mt-6 text-sm">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                        when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                </div>
                <div className="flex-1 flex items-start md:justify-end gap-20">
                    <div>
                        <h2 className="font-semibold text-gray-800 mb-5">Subscribe to our newsletter</h2>
                        <div className="text-sm space-y-2">
                            <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
                            <div className="flex items-center gap-2 pt-4">
                                <input className="border border-gray-500/30 placeholder-gray-500 focus:ring-2 ring-indigo-600 outline-none w-full max-w-64 h-9 rounded px-2" type="email" placeholder="Enter your email" />
                                <button className="bg-blue-600 w-24 h-9 text-white rounded">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <p className="pt-4 text-center text-xs md:text-sm pb-5">
                Copyright 2024 © <a href="https://prebuiltui.com">PrebuiltUI</a>. All Right Reserved.
            </p>
        </footer> */
}
