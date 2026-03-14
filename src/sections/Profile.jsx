import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

/**
 * Professional Profile section with a floating glass card
 */
export default function Profile() {
  return (
    <section id="profile" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 text-sm uppercase tracking-widest mb-3 font-medium">About Me</p>
          <h2 className="section-title">Professional Profile</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-medical-500 mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Profile Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass border-glow rounded-3xl p-8 md:p-12 card-hover"
        >
          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Avatar */}
            <motion.div
              className="flex-shrink-0"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-teal-500/30 to-medical-500/30 border border-teal-500/30 flex items-center justify-center relative">
                <div className="text-5xl font-display font-bold gradient-text">HM</div>
                {/* Decorative rings */}
                <div className="absolute -inset-3 rounded-3xl border border-teal-500/20 animate-pulse-slow" />
                <div className="absolute -inset-6 rounded-3xl border border-medical-500/10 animate-pulse-slow" style={{ animationDelay: '1s' }} />
              </div>
            </motion.div>

            {/* Text content */}
            <div className="flex-1">
              <h3 className="font-display font-bold text-2xl text-white mb-1">Harshitha Mende</h3>
              <p className="text-teal-400 font-medium mb-6">
                Doctor of Pharmacy (Pharm.D.) Student | Clinical Research Enthusiast
              </p>

              <p className="text-white/70 leading-relaxed mb-6">
                Doctor of Pharmacy (Pharm.D.) student with a strong academic background and practical exposure
                to clinical research environments, hospital-based clinical practice, and training in clinical
                data management, pharmacovigilance, and regulatory affairs.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                Demonstrated experience supporting <span className="text-teal-400 font-medium">Phase III clinical trials</span>, 
                preparing research documentation, and collaborating with multidisciplinary healthcare teams.
              </p>
              <p className="text-white/70 leading-relaxed">
                Highly motivated to contribute to ethically conducted, data-driven clinical studies that enhance{' '}
                <span className="text-medical-400 font-medium">patient safety</span> and regulatory compliance.
              </p>

              {/* Info pills */}
              <div className="flex flex-wrap gap-3 mt-8">
                {[
                  { icon: '📍', text: 'Vijayawada, India' },
                  { icon: '📧', text: 'harshithamende2619@gmail.com' },
                  { icon: '📱', text: '+91 9848681189' },
                ].map((item) => (
                  <span
                    key={item.text}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-white/70 border border-white/10"
                  >
                    <span>{item.icon}</span>
                    {item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
