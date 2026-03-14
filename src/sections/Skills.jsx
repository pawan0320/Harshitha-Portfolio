import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

const skillGroups = [
  {
    category: 'Clinical Research',
    icon: '🔬',
    color: 'text-teal-400',
    borderColor: 'border-teal-500/30',
    skills: [
      { name: 'Clinical Trial Coordination', level: 75 },
      { name: 'Trial Documentation', level: 80 },
      { name: 'Pharmacovigilance Reporting', level: 70 },
      { name: 'Clinical Data Management (Excel)', level: 78 },
    ],
  },
  {
    category: 'Regulatory Knowledge',
    icon: '📋',
    color: 'text-medical-400',
    borderColor: 'border-medical-500/30',
    skills: [
      { name: 'Regulatory Compliance Basics', level: 72 },
      { name: 'Good Clinical Practice (GCP)', level: 82 },
    ],
  },
  {
    category: 'Professional Skills',
    icon: '💼',
    color: 'text-purple-400',
    borderColor: 'border-purple-500/30',
    skills: [
      { name: 'MS Office Suite', level: 90 },
      { name: 'Written Communication', level: 88 },
      { name: 'Verbal Communication', level: 85 },
      { name: 'Attention to Detail', level: 92 },
    ],
  },
];

function SkillBar({ name, level, color }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-white/70">{name}</span>
        <span className={`text-xs font-semibold ${color}`}>{level}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-teal-500 to-medical-500"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="absolute right-0 bottom-0 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl" />
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">Expertise</p>
          <h2 className="section-title">Skills & Competencies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Skill groups */}
        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`glass rounded-2xl p-6 card-hover border ${group.borderColor}`}
              whileHover={{ scale: 1.02 }}
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className={`font-display font-semibold text-base ${group.color}`}>{group.category}</h3>
              </div>

              {/* Skills */}
              {group.skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} color={group.color} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Floating skill pills */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-10"
        >
          {['GCP', 'ICH Guidelines', 'CDSCO', 'ADE Reporting', 'EHR', 'MS Excel', 'Medical Terminology', 'Patient Safety'].map((tag) => (
            <motion.span
              key={tag}
              className="px-4 py-2 rounded-full glass border border-teal-500/20 text-sm text-teal-300/80 hover:border-teal-400/50 hover:text-teal-300 transition-colors cursor-default"
              whileHover={{ scale: 1.1, y: -3 }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
