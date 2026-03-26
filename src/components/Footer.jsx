import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import assets from "../assets/assets";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { getAllPublishedContent } from "../utils/dataManager";

const Footer = () => {
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [submittingSubscribe, setSubmittingSubscribe] = useState(false);
  const [latestResources, setLatestResources] = useState([]);

  const getFirstThreeWords = (text = "") => {
    const words = String(text).trim().split(/\s+/).filter(Boolean);
    if (words.length <= 3) return words.join(" ");
    return `${words.slice(0, 3).join(" ")}...`;
  };

  useEffect(() => {
    const loadLatest = async () => {
      const content = await getAllPublishedContent();
      const latest = [...content]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 3);
      setLatestResources(latest);
    };

    loadLatest();
  }, []);

  const handleSubscribe = async (event) => {
    event.preventDefault();
    if (submittingSubscribe) return;

    const email = subscribeEmail.trim();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }

    try {
      setSubmittingSubscribe(true);
      await addDoc(collection(db, "newsletter_subscriptions"), {
        email,
        source: "footer",
        timestamp: serverTimestamp(),
      });
      toast.success("Subscribed successfully");
      setSubscribeEmail("");
    } catch (error) {
      console.error("Failed to subscribe", error);
      toast.error("Could not subscribe right now. Please try again.");
    } finally {
      setSubmittingSubscribe(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
    >
      {/* Footer Main Content */}
      <div className="container-custom py-7 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-7 xl:gap-8 mb-5">
          {/* Brand Section - Left */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-shrink-0 space-y-5"
          >
            <img
              src={assets.LeadWisdomLogo}
              alt="B2BReports Logo"
              className="h-12 md:h-12 w-auto object-contain"
            />

            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Our Address
              </h3>
              <h4 className="font-semibold text-gray-900 dark:text-white text-base mb-2">
                INDIA (HQ):
              </h4>
              <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                A7, 4th Floor, Srushti, Baner Rd,<br />
                Baner, Pune, Maharashtra 411045
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                <span className="font-semibold">Phone:</span> +91-880-555-1680
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                <span className="font-semibold">Email:</span>{" "}
                <a href="mailto:contact@salesbie.co" className="text-primary hover:underline">
                  contact@salesbie.co
                </a>
              </p>
            </div>
          </motion.div>

          {/* Asset Types */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true }}
            className="xl:pl-4"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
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

          {/* Latest Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="xl:pl-4 min-w-0"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Latest Resources
            </h3>
            {latestResources.length > 0 ? (
              <ul className="space-y-3 text-base text-gray-600 dark:text-gray-400">
                {latestResources.map((resource) => (
                  <li key={resource.id}>
                    <button
                      type="button"
                      onClick={() => window.open(`/resource/${resource.id}`, "_blank", "noopener,noreferrer")}
                      className="block max-w-[260px] text-left hover:text-primary transition leading-relaxed whitespace-normal break-words"
                    >
                      {getFirstThreeWords(resource.title || "Untitled Resource")}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-base text-gray-600 dark:text-gray-400">No resources available yet.</p>
            )}
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            viewport={{ once: true }}
            className="flex-shrink-0"
          >
            <div className="mt-2 md:mt-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Our Newsletter</h3>
              <form onSubmit={handleSubscribe} className="flex overflow-hidden rounded-md border border-gray-300 dark:border-gray-600">
                <input
                  type="email"
                  placeholder="Enter email here.."
                  value={subscribeEmail}
                  onChange={(event) => setSubscribeEmail(event.target.value)}
                  className="flex-1 px-3 py-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 outline-none min-w-0"
                />
                <button
                  type="submit"
                  disabled={submittingSubscribe}
                  className="px-4 py-2 bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors whitespace-nowrap"
                >
                  {submittingSubscribe ? "Saving..." : "Subscribe"}
                </button>
              </form>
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
        className="py-3 text-center text-sm text-gray-600 dark:text-gray-400"
      >
        <p className="font-medium text-gray-700 dark:text-gray-300 text-xs md:text-sm">
          &copy; All Rights Reserved. Copyright {new Date().getFullYear()}{' '}
          <span className="font-semibold text-gray-900 dark:text-white">B2BReports.</span>
        </p>
        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs md:text-sm">
          <Link to="/unsubscribe" className="text-primary hover:underline">
            Unsubscribe
          </Link>
          <span className="text-primary">|</span>
          <Link to="/do-not-sell-my-data" className="text-primary hover:underline">
            Do Not Sell My Data
          </Link>
          <span className="text-primary">|</span>
          <Link to="/privacy-policy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
        </div>
      </motion.div>
    </motion.div>

  );
};

export default Footer;
