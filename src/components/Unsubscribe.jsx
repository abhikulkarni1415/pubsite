import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

const reasonOptions = [
  "I don't think the content is relevant.",
  "I am having difficulty receiving or viewing content.",
  "I received too many emails.",
  "I do not remember subscribing to receive emails.",
  "Other",
];

const Unsubscribe = () => {
  const [form, setForm] = useState({
    email: "",
    reason: reasonOptions[0],
    otherReason: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isOtherReason = useMemo(() => form.reason === "Other", [form.reason]);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (!form.email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    if (isOtherReason && !form.otherReason.trim()) {
      toast.error("Please add your unsubscribe reason");
      return;
    }

    try {
      setIsSubmitting(true);
      await addDoc(collection(db, "unsubscribe_requests"), {
        email: form.email.trim(),
        reason: isOtherReason ? form.otherReason.trim() : form.reason,
        reasonType: form.reason,
        source: "website",
        timestamp: serverTimestamp(),
      });

      toast.success("Your unsubscribe request has been submitted.");
      setForm({ email: "", reason: reasonOptions[0], otherReason: "" });
    } catch (error) {
      console.error("Failed to submit unsubscribe request", error);
      toast.error("Could not submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 dark:bg-gray-950 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="bg-primary px-6 py-5 text-center">
          <h1 className="text-h3 text-white underline underline-offset-4">B2BReports</h1>
        </div>

        <form onSubmit={onSubmit} className="space-y-8 px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid items-center gap-4 sm:grid-cols-[90px_1fr]">
            <label htmlFor="unsubscribe-email" className="text-body font-medium text-gray-700 dark:text-gray-300">
              Email
            </label>
            <input
              id="unsubscribe-email"
              type="email"
              className="input-field"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="Enter your email address"
              required
            />
          </div>

          <div>
            <p className="mb-3 text-body font-semibold text-gray-800 dark:text-gray-200">
              Please select unsubscribe reason:
            </p>
            <div className="space-y-2">
              {reasonOptions.map((option) => (
                <label key={option} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                  <input
                    type="radio"
                    name="unsubscribe-reason"
                    className="mt-1 h-4 w-4 border-gray-300 text-primary focus:ring-primary/30"
                    checked={form.reason === option}
                    onChange={() => setForm((prev) => ({ ...prev, reason: option }))}
                  />
                  <span className="text-body">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {isOtherReason && (
            <div>
              <label htmlFor="other-reason" className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Please specify
              </label>
              <textarea
                id="other-reason"
                rows={4}
                className="input-field"
                placeholder="Tell us your reason"
                value={form.otherReason}
                onChange={(event) => setForm((prev) => ({ ...prev, otherReason: event.target.value }))}
                required
              />
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-lg min-w-36 rounded-md text-white">
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Unsubscribe;
