import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

const requestChoices = [
  "Do not sell my personal information",
  "Delete my data",
  "Send me information on the data you hold about me",
];

const communicationChoices = ["Email", "Postal", "Other"];

const countryOptions = [
  "Select",
  "United States",
  "Canada",
  "United Kingdom",
  "France",
  "Germany",
  "India",
  "Singapore",
  "Australia",
  "Other",
];

const DoNotSellMyData = () => {
  const [form, setForm] = useState({
    requestTypes: [],
    firstName: "",
    lastName: "",
    businessEmail: "",
    phoneNumber: "",
    jobTitle: "",
    country: "Select",
    requestDetails: "",
    communicationTypes: [],
    otherCommunication: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleArrayValue = (field, value) => {
    setForm((prev) => {
      const hasValue = prev[field].includes(value);
      return {
        ...prev,
        [field]: hasValue ? prev[field].filter((item) => item !== value) : [...prev[field], value],
      };
    });
  };

  const isOtherCommunicationSelected = form.communicationTypes.includes("Other");

  const onSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    if (!form.requestTypes.length) {
      toast.error("Please select at least one request type");
      return;
    }

    if (!form.firstName.trim() || !form.lastName.trim() || !form.businessEmail.trim()) {
      toast.error("Please complete all required fields");
      return;
    }

    if (form.country === "Select") {
      toast.error("Please select your country");
      return;
    }

    if (!form.requestDetails.trim()) {
      toast.error("Please add request details");
      return;
    }

    if (!form.communicationTypes.length) {
      toast.error("Please select communication type");
      return;
    }

    if (isOtherCommunicationSelected && !form.otherCommunication.trim()) {
      toast.error("Please define other communication type");
      return;
    }

    try {
      setIsSubmitting(true);
      await addDoc(collection(db, "privacy_data_requests"), {
        ...form,
        source: "website",
        timestamp: serverTimestamp(),
      });

      toast.success("Your request has been submitted successfully.");
      setForm({
        requestTypes: [],
        firstName: "",
        lastName: "",
        businessEmail: "",
        phoneNumber: "",
        jobTitle: "",
        country: "Select",
        requestDetails: "",
        communicationTypes: [],
        otherCommunication: "",
      });
    } catch (error) {
      console.error("Failed to submit data privacy request", error);
      toast.error("Could not submit right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 px-4 py-10 dark:from-gray-950 dark:to-gray-900 sm:py-14">
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,#dbeafe_0,#f8fafc_28%,transparent_50%),radial-gradient(circle_at_80%_30%,#bfdbfe_0,#f8fafc_30%,transparent_55%),radial-gradient(circle_at_65%_75%,#e0f2fe_0,#f8fafc_30%,transparent_58%)] dark:bg-[radial-gradient(circle_at_20%_20%,#1e3a8a_0,#0b1220_35%,transparent_58%),radial-gradient(circle_at_80%_30%,#1d4ed8_0,#0b1220_30%,transparent_58%),radial-gradient(circle_at_65%_75%,#0f172a_0,#0b1220_28%,transparent_58%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative mx-auto w-full max-w-4xl"
      >
        <h1 className="mb-8 text-center text-h2 text-gray-900 dark:text-white">Do Not Sell My Data</h1>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-gray-200 bg-white/95 p-5 shadow-xl backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/90 sm:p-8"
        >
          <div className="mb-5">
            <p className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Please describe your request (select all that apply) <span className="text-red-500">*</span>
            </p>
            <div className="space-y-1.5">
              {requestChoices.map((choice) => (
                <label key={choice} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30"
                    checked={form.requestTypes.includes(choice)}
                    onChange={() => toggleArrayValue("requestTypes", choice)}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                First name <span className="text-red-500">*</span>
              </label>
              <input className="input-field" value={form.firstName} onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))} placeholder="Enter your first name" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Last name <span className="text-red-500">*</span>
              </label>
              <input className="input-field" value={form.lastName} onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))} placeholder="Enter your last name" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Business email <span className="text-red-500">*</span>
              </label>
              <input className="input-field" type="email" value={form.businessEmail} onChange={(e) => setForm((p) => ({ ...p, businessEmail: e.target.value }))} placeholder="Enter your business email" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Phone number
              </label>
              <input className="input-field" value={form.phoneNumber} onChange={(e) => setForm((p) => ({ ...p, phoneNumber: e.target.value }))} placeholder="Enter your phone number" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Job title
              </label>
              <input className="input-field" value={form.jobTitle} onChange={(e) => setForm((p) => ({ ...p, jobTitle: e.target.value }))} placeholder="Enter your job title" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Country <span className="text-red-500">*</span>
              </label>
              <select className="input-field" value={form.country} onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}>
                {countryOptions.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Request Details <span className="text-red-500">*</span>
            </label>
            <textarea
              className="input-field"
              rows={4}
              placeholder="Please let us know the info you are requesting"
              value={form.requestDetails}
              onChange={(e) => setForm((p) => ({ ...p, requestDetails: e.target.value }))}
            />
          </div>

          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Type of Communication Received <span className="text-red-500">*</span>
            </p>
            <div className="space-y-1.5">
              {communicationChoices.map((choice) => (
                <label key={choice} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/30"
                    checked={form.communicationTypes.includes(choice)}
                    onChange={() => toggleArrayValue("communicationTypes", choice)}
                  />
                  <span>{choice}</span>
                </label>
              ))}
            </div>
          </div>

          {isOtherCommunicationSelected && (
            <div className="mt-3">
              <label className="mb-1.5 block text-sm font-semibold text-gray-700 dark:text-gray-300">Other - Please define below</label>
              <textarea
                className="input-field"
                rows={3}
                value={form.otherCommunication}
                onChange={(e) => setForm((p) => ({ ...p, otherCommunication: e.target.value }))}
                placeholder="Describe the communication type"
              />
            </div>
          )}

          <div className="mt-7 flex justify-center">
            <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-lg min-w-60 text-white">
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default DoNotSellMyData;
