import React, { useState } from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

const ContactUs = ({ isOpen, onClose }) => {
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateMobile = (mobile) => {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile.replace(/[\s-]/g, ''));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    
    if (isSubmitting) return;

    const formData = new FormData(event.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const mobile = formData.get("mobile");
    const message = formData.get("message");
    const errors = {};

    // Validate email
    if (!validateEmail(email)) {
      errors.email = "Please enter a valid email address";
    }

    // Validate mobile
    if (!validateMobile(mobile)) {
      errors.mobile = "Please enter a valid 10-digit mobile number";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error("Please fix the validation errors");
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    try {
      // Save to Firebase Firestore
      const res = await addDoc(collection(db, "contacts"), {
        name: name,
        email: email,
        mobile: mobile,
        message: message || "",
        timestamp: serverTimestamp(),
        status: "new"
      });

      console.log(res, "res is here")

      toast.success("Thank you for your submission! We'll get back to you soon.");
      event.target.reset();
      setIsSubmitting(false);
      setTimeout(() => onClose(), 1500);
    } catch (error) {
      console.error("Error saving to Firebase:", error);
      toast.error("Failed to submit form. Please try again.");
      setIsSubmitting(false);
    }
  };

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-md z-50"
            onClick={onClose}
          />

          {/* Modal Content */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="pointer-events-auto relative bg-gray-50 dark:bg-gray-950 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-800 cursor-none scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10 shadow-md cursor-none"
              >
                <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Body */}
              <div className="flex flex-col items-center gap-7 px-6 sm:px-10 py-10 text-gray-700 dark:text-white">
                <div className="w-full">
                  <div className="text-center mb-2">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 bg-clip-text mb-3">
                      Reach out to us
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                      Ready to grow your brand?
                    </p>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                      Let's connect and build something exceptional together.
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={onSubmit}
                  className="grid sm:grid-cols-2 gap-3 sm:gap-5 w-full px-6 sm:px-10 pb-6"
                >
                  <div className="">
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Your Name <span className="text-red-500">*</span></p>
                    <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900">
                      <img src={assets.person_icon} alt="" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        className="w-full p-3 text-sm outline-none bg-transparent text-gray-900 dark:text-white cursor-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="">
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Email ID <span className="text-red-500">*</span></p>
                    <div className={`flex pl-3 rounded-lg border ${formErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'} bg-white dark:bg-gray-900`}>
                      <img src={assets.email_icon} alt="" />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="w-full p-3 text-sm outline-none bg-transparent text-gray-900 dark:text-white cursor-none"
                        required
                        onChange={() => setFormErrors({...formErrors, email: null})}
                      />
                    </div>
                    {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Mobile Number <span className="text-red-500">*</span></p>
                    <div className={`flex pl-3 rounded-lg border ${formErrors.mobile ? 'border-red-500' : 'border-gray-300 dark:border-gray-700'} bg-white dark:bg-gray-900`}>
                      <span className="flex items-center text-gray-600 dark:text-gray-400">📱</span>
                      <input
                        type="tel"
                        name="mobile"
                        placeholder="Enter your 10-digit mobile number"
                        className="w-full p-3 text-sm outline-none bg-transparent text-gray-900 dark:text-white cursor-none"
                        maxLength="15"
                        required
                        onChange={() => setFormErrors({...formErrors, mobile: null})}
                      />
                    </div>
                    {formErrors.mobile && <p className="text-red-500 text-xs mt-1">{formErrors.mobile}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Message</p>
                    <textarea
                      rows={6}
                      name="message"
                      placeholder="Enter your message"
                      className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white cursor-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-max flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-10 py-3 rounded-full hover:scale-105 transition-all shadow-lg hover:shadow-xl ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                    {!isSubmitting && <img src={assets.arrow_icon} alt="" className="w-4" />}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactUs;
