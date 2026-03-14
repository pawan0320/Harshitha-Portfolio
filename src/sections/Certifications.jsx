import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

const certifications = [
  {
    title: 'Simulation & Hands-On Clinical Procedures (Level II)',
    issuer: 'Faith Academy for Clinical Training and Simulation',
    year: '2024',
    icon: '🩺',
    color: 'from-teal-500 to-teal-600',
    glow: 'shadow-teal-500/30',
  },
  {
    title: 'Clinical Data Management, Pharmacovigilance & Regulatory Affairs',
    issuer: 'Cavaxion Clinical Research Pvt. Ltd.',
    year: '2024 – 2025',
    icon: '📊',
    color: 'from-medical-500 to-medical-600',
    glow: 'shadow-medical-500/30',
  },
  {
    title: 'Fundamentals of Research',
    issuer: 'Swayam Online Certification',
    year: '2024',
    icon: '🧪',
    color: 'from-purple-500 to-purple-600',
    glow: 'shadow-purple-500/30',
  },
  {
    title: 'Integrated Approach to Childhood Diseases and Developmental Disorders',
    issuer: 'NPTEL',
    year: '2024',
    icon: '👶',
    color: 'from-pink-500 to-rose-600',
    glow: 'shadow-pink-500/30',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-6">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">Credentials</p>
          <h2 className="section-title">Research Training & Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Badge grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`glass rounded-2xl p-6 card-hover shadow-lg ${cert.glow} group`}
              whileHover={{ scale: 1.03 }}
            >
              <div className="flex items-start gap-5">
                {/* Icon badge */}
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-3xl flex-shrink-0 shadow-lg`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {cert.icon}
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-display font-semibold text-base text-white leading-snug mb-2 group-hover:text-teal-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-white/50 text-sm mb-3">{cert.issuer}</p>
                  <div className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className={`text-xs font-semibold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                      {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
