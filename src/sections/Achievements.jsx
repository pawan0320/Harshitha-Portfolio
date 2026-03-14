import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };
const scaleIn = { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } };

const achievements = [
  {
    prize: '🥇 First Prize',
    title: 'Research Presentation',
    event: 'Indo-Gulf International Conference',
    year: '2024',
    color: 'from-yellow-500/20 to-amber-600/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
  },
  {
    prize: '🥈 Second Prize',
    title: 'Public Health Leaflet Competition',
    event: 'National Pharmacy Week',
    year: '2024',
    color: 'from-slate-400/20 to-slate-500/10',
    border: 'border-slate-400/30',
    text: 'text-slate-300',
  },
  {
    prize: '💯 Perfect Score',
    title: 'National Level E-Quiz',
    event: 'World Hepatitis Day',
    year: '2024',
    color: 'from-teal-500/20 to-teal-600/10',
    border: 'border-teal-500/30',
    text: 'text-teal-400',
  },
  {
    prize: '🌟 Active Member',
    title: 'National Service Scheme (NSS)',
    event: 'Community Service',
    year: 'Ongoing',
    color: 'from-medical-500/20 to-medical-600/10',
    border: 'border-medical-500/30',
    text: 'text-medical-400',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-6">
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-medical-500/5 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">Honours</p>
          <h2 className="section-title">Academic Achievements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              variants={scaleIn} initial="hidden" whileInView="visible" viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass rounded-2xl p-6 card-hover border ${ach.border} bg-gradient-to-br ${ach.color} text-center`}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              {/* Floating prize emoji */}
              <motion.div
                className="text-4xl mb-3"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3 + idx * 0.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {ach.prize.split(' ')[0]}
              </motion.div>

              <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${ach.text}`}>
                {ach.prize.split(' ').slice(1).join(' ')}
              </div>
              <h3 className="font-display font-bold text-sm text-white leading-snug mb-2">
                {ach.title}
              </h3>
              <p className="text-white/50 text-xs mb-3">{ach.event}</p>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${ach.border} ${ach.text} bg-transparent`}>
                {ach.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
