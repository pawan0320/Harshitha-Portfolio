import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

const experiences = [
  {
    role: 'Clinical Research Intern',
    org: 'HCG City Cancer Centre, Vijayawada',
    period: 'Apr 2025 – May 2025',
    type: 'Research',
    color: 'from-teal-500 to-teal-600',
    glow: 'shadow-teal-500/30',
    icon: '🔬',
    responsibilities: [
      'Participated in internal review and monitoring activities for a Phase III clinical trial in Head and Neck Cancer',
      'Prepared and organized trial documentation for Pre-Study Site Visits (PSSV) and Site Initiation Visits (SIV)',
      'Supported protocol adherence following Good Clinical Practice (GCP) standards',
      'Observed patient recruitment, data collection, and clinical trial workflows',
    ],
  },
  {
    role: 'Clinical Intern',
    org: 'Government General Hospital, Vijayawada',
    period: 'Jan 2025 – Feb 2025',
    type: 'Clinical',
    color: 'from-medical-500 to-medical-600',
    glow: 'shadow-medical-500/30',
    icon: '🏥',
    responsibilities: [
      'Completed clinical rotations in cardiology, oncology, nephrology, and general surgery departments',
      'Assisted in patient assessment, documentation, and medication-related observations',
      'Improved interdisciplinary collaboration and patient communication skills',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      {/* Background accent */}
      <div className="absolute left-0 top-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">Career</p>
          <h2 className="section-title">Clinical & Research Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500/50 via-medical-500/30 to-transparent" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-6 mb-16 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-teal-400 to-medical-400 border-2 border-navy-900 shadow-lg shadow-teal-500/50 mt-8 md:mt-6" />

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-1/2" />

              {/* Card */}
              <div className="ml-12 md:ml-0 md:w-1/2 md:px-6">
                <motion.div
                  className={`glass rounded-2xl p-6 card-hover shadow-lg ${exp.glow}`}
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Header row */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}>
                      {exp.icon}
                    </div>
                    <div>
                      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${exp.color} text-white mb-2`}>
                        {exp.type}
                      </span>
                      <h3 className="font-display font-bold text-xl text-white">{exp.role}</h3>
                      <p className="text-teal-400 text-sm font-medium">{exp.org}</p>
                      <p className="text-white/40 text-xs mt-1 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {exp.period}
                      </p>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 flex-shrink-0 mt-2" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
