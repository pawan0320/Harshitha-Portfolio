import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

const education = [
  {
    degree: 'Doctor of Pharmacy (Pharm.D.)',
    institution: 'Vijaya Institute of Pharmaceutical Sciences for Women',
    period: '2021 – 2027',
    icon: '🎓',
    color: 'from-teal-500/20 to-teal-600/10',
    border: 'border-teal-500/30',
    badge: 'Ongoing',
    badgeColor: 'bg-teal-500/20 text-teal-400',
  },
  {
    degree: 'Senior Secondary Education (Science)',
    institution: 'Sri Chaitanya Junior College',
    period: '2021',
    score: '92.10%',
    icon: '📚',
    color: 'from-medical-500/20 to-medical-600/10',
    border: 'border-medical-500/30',
    badge: 'Distinction',
    badgeColor: 'bg-medical-500/20 text-medical-400',
  },
  {
    degree: 'Secondary Education (CBSE)',
    institution: "St. John's English Medium High School",
    period: '2019',
    score: '91.20%',
    icon: '🏫',
    color: 'from-purple-500/20 to-purple-600/10',
    border: 'border-purple-500/30',
    badge: 'Distinction',
    badgeColor: 'bg-purple-500/20 text-purple-400',
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-6">
      <div className="absolute right-0 top-0 w-72 h-72 bg-medical-500/5 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">Academics</p>
          <h2 className="section-title">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative glass rounded-2xl p-6 card-hover border ${edu.border} bg-gradient-to-br ${edu.color}`}
              whileHover={{ scale: 1.04 }}
            >
              {/* Icon */}
              <div className="text-4xl mb-4">{edu.icon}</div>

              {/* Badge */}
              <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${edu.badgeColor}`}>
                {edu.badge}
              </span>

              <h3 className="font-display font-bold text-lg text-white leading-snug mb-3">
                {edu.degree}
              </h3>
              <p className="text-white/60 text-sm mb-4 leading-relaxed">{edu.institution}</p>

              {/* Period and score */}
              <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {edu.period}
                </div>
                {edu.score && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-400">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Score: {edu.score}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
