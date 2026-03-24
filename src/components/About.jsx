import React from "react";
import { motion } from "framer-motion";

const reasons = [
  {
    title: "Try Before You Commit",
    description:
      "We offer risk-free onboarding to make sure you are fully confident in our methods and approach from day one.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20h9" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4 12.5-12.5z" />
      </svg>
    ),
  },
  {
    title: "Sales Growth Playbook",
    description:
      "Leverage our proven strategies to craft a value story that sets you apart from the competition.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6m3 6V7m3 10v-4m3 8H6a2 2 0 01-2-2V5a2 2 0 012-2h8.586A2 2 0 0116 3.586L19.414 7A2 2 0 0120 8.414V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Rapid Launch and Results",
    description:
      "We kickstart your outbound sales campaign in under 7 days because fast growth needs fast execution.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Motivated Sales Team",
    description:
      "Our reps enjoy rewarding careers with real opportunities for growth, staying focused, driven, and accountable.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5V4H2v16h5m10 0v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4m10 0H7" />
      </svg>
    ),
  },
  {
    title: "Let the Numbers Speak",
    description:
      "On average, our clients see over 16% year-over-year growth after partnering with us. The outcomes are measurable.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l6-6 4 4 8-8" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 7h7v7" />
      </svg>
    ),
  },
  {
    title: "Dedicated Team Model",
    description:
      "Instead of hiring just one SDR, you get a full team of specialists across B2B sales and marketing disciplines.",
    icon: (
      <svg className="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" strokeWidth={2} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M23 21v-2a4 4 0 00-3-3.87" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
  },
];

const About = () => {
  return (
    <div className="bg-white transition-colors dark:bg-gray-950">
      <section className="container-custom section-padding pt-10 sm:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="section-badge mb-4">About Us</span>
          <h1 className="text-h1 mb-5 text-gray-900 dark:text-white">
            Growth Systems Built for <span className="gradient-text">Modern B2B Teams</span>
          </h1>
          <p className="mx-auto max-w-3xl text-body-lg text-gray-600 dark:text-gray-300">
            B2BReports delivers proven lead, appointment, and demand generation programs for teams that need structure,
            clarity, and reliable pipeline outcomes.
          </p>
        </motion.div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="container-custom pb-12 sm:pb-16"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="section-badge mb-4">Why Choose Us</span>
          <h2 className="text-h2 mb-4 text-gray-900 dark:text-white">A team built for repeatable revenue growth</h2>
          <p className="text-gray-600 dark:text-gray-300">
            We combine proven processes, fast execution, and a specialist operating model to support ambitious B2B brands.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              viewport={{ once: true }}
              className="card card-padding rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                {reason.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{reason.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="container-custom pb-12 sm:pb-20"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-primary/15 bg-gradient-to-br from-primary/10 via-blue-100 to-white p-8 shadow-lg dark:border-primary/20 dark:from-primary/15 dark:via-blue-950 dark:to-gray-900 sm:p-10">
            <span className="section-badge mb-4">Our Strategy</span>
            <h2 className="mb-4 text-h2 text-gray-900 dark:text-white">
              We turn fragmented outreach into a <span className="gradient-text">disciplined growth engine</span>
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              Our approach blends messaging, targeting, sales operations, and demand generation into one accountable system.
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              That means faster launches, cleaner execution, and a stronger path from awareness to booked conversations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true }}
              className="card card-padding-lg rounded-2xl border border-gray-200 bg-white shadow-md dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3.09 6.26L22 9l-5 4.87L18.18 21 12 17.77 5.82 21 7 13.87 2 9l6.91-.74L12 2z" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-primary">Vision</h3>
              <p className="text-gray-700 dark:text-gray-300">
                To become the world&apos;s most trusted B2B sales and marketing growth partner through operational excellence and measurable results.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              viewport={{ once: true }}
              className="card card-padding-lg rounded-2xl border border-gray-200 bg-white shadow-md dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-primary">Mission</h3>
              <p className="text-gray-700 dark:text-gray-300">
                To leverage best-in-class processes and technology to deliver on our commitments and meet service-level expectations every time.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;
