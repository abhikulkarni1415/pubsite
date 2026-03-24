import React, { useState } from "react";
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
    return mobileRegex.test(String(mobile).replace(/[\s-]/g, ""));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const formData = new FormData(event.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const countryCode = formData.get("countryCode");
    const mobile = formData.get("mobile");
    const message = formData.get("message");
    const errors = {};

    if (!validateEmail(email)) {
      errors.email = "Please enter a valid email address";
    }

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
      await addDoc(collection(db, "contacts"), {
        name,
        email,
        countryCode,
        mobile,
        fullMobile: `${countryCode} ${mobile}`,
        message: message || "",
        timestamp: serverTimestamp(),
        status: "new",
      });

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

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md"
            onClick={onClose}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="pointer-events-auto relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gray-200 bg-gray-50 shadow-2xl dark:border-gray-800 dark:bg-gray-950 cursor-none scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-colors hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 cursor-none"
                aria-label="Close contact form"
              >
                <svg className="h-5 w-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col items-center gap-7 px-6 py-10 text-gray-700 dark:text-white sm:px-10">
                <div className="w-full text-center">
                  <h2 className="mb-3 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                    Reach out to us
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                    Ready to grow your brand?
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 sm:text-base">
                    Let&apos;s connect and build something exceptional together.
                  </p>
                </div>

                <form onSubmit={onSubmit} className="grid w-full gap-4 px-6 pb-6 sm:grid-cols-2 sm:gap-5 sm:px-10">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      className="input-field cursor-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Email ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      className={`input-field cursor-none ${formErrors.email ? "error" : ""}`}
                      required
                      onChange={() => setFormErrors({ ...formErrors, email: null })}
                    />
                    {formErrors.email && <p className="mt-1.5 text-xs text-red-500">{formErrors.email}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-[120px_1fr] gap-2">
                      <select
                        name="countryCode"
                        defaultValue="+91"
                        className="input-field cursor-none"
                        aria-label="Country code"
                      >
                        <option value="+91">+91 (IN)</option>
                        <option value="+1">+1 (US/CA)</option>
                        <option value="+44">+44 (UK)</option>
                        <option value="+33">+33 (FR)</option>
                        <option value="+49">+49 (DE)</option>
                        <option value="+65">+65 (SG)</option>
                        <option value="+61">+61 (AU)</option>
                      </select>
                      <input
                        type="tel"
                        name="mobile"
                        placeholder="Enter your 10-digit mobile number"
                        className={`input-field cursor-none ${formErrors.mobile ? "error" : ""}`}
                        maxLength="15"
                        required
                        onChange={() => setFormErrors({ ...formErrors, mobile: null })}
                      />
                    </div>
                    {formErrors.mobile && <p className="mt-1.5 text-xs text-red-500">{formErrors.mobile}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      name="message"
                      placeholder="Tell us how we can help..."
                      className="input-field cursor-none"
                    />
                  </div>

                  <div className="flex justify-end sm:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`btn btn-primary btn-lg btn-rounded ${isSubmitting ? "cursor-not-allowed opacity-70" : ""}`}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="inline-flex h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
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
