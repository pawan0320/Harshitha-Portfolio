import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { DNACanvas } from '../components/DNAScene';

/**
 * Hero Section - Full screen with 3D DNA, animated text, CTA buttons
 */
export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-medical-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      {/* 3D Canvas - right side on desktop, top on mobile */}
      <div className="absolute inset-0 flex items-center justify-end pointer-events-none">
        <div className="w-full md:w-1/2 h-full pointer-events-auto opacity-80">
          <Suspense fallback={null}>
            <DNACanvas />
          </Suspense>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="md:w-1/2">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            <span className="text-teal-400 text-sm font-medium">Available for Research Opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-7xl leading-tight mb-4"
          >
            <span className="text-white">Harshitha</span>
            <br />
            <span className="gradient-text text-shadow-glow">Mende</span>
          </motion.h1>

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-medical-400 text-xl font-medium mb-4 font-display"
          >
            Doctor of Pharmacy (Pharm.D.) Student
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white/60 text-lg max-w-lg mb-8 leading-relaxed"
          >
            Passionate about <span className="text-teal-400">clinical research</span>, patient safety, and{' '}
            <span className="text-medical-400">regulatory excellence</span>.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex gap-6 mb-10"
          >
            {[
              { val: '4+', label: 'Certifications' },
              { val: 'Phase III', label: 'Trial Experience' },
              { val: '3', label: 'Awards Won' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display font-bold text-2xl gradient-text">{s.val}</p>
                <p className="text-white/40 text-xs">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button
              onClick={() => scrollTo('#experience')}
              className="glow-btn px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-medical-500 text-white font-semibold text-sm shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id="view-experience-btn"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                View Experience
              </span>
            </motion.button>

            <motion.button
              onClick={() => scrollTo('#contact')}
              className="glow-btn px-8 py-3.5 rounded-xl glass border border-teal-500/30 text-teal-400 font-semibold text-sm hover:bg-teal-500/10 hover:border-teal-400/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id="contact-btn"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Me
              </span>
            </motion.button>

            {/* LinkedIn Profile Button */}
            <motion.a
              href="https://www.linkedin.com/in/harshitha-mende"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Harshitha Mende on LinkedIn"
              id="linkedin-hero-btn"
              className="glow-btn inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #0077B5, #005885)',
                boxShadow: '0 4px 24px rgba(0,119,181,0.25)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 6px 32px rgba(0,119,181,0.5)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* LinkedIn SVG icon */}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn Profile
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-xs text-white/40 tracking-widest uppercase">Scroll</p>
        <div className="w-px h-8 bg-gradient-to-b from-teal-400 to-transparent" />
      </motion.div>
    </section>
  );
}
