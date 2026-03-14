import React from 'react';
import { motion } from 'framer-motion';

/**
 * Footer with gradient divider, LinkedIn icon, and copyright
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative py-10 px-6 border-t border-white/5 mt-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-medical-500 flex items-center justify-center text-xs font-bold text-white">
            HM
          </div>
          <div>
            <p className="text-white/80 text-sm font-semibold font-display">Harshitha Mende</p>
            <p className="text-white/30 text-xs">Pharm.D. Student | Clinical Research</p>
          </div>
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-3">
          <motion.a
            href="https://www.linkedin.com/in/harshitha-mende"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Connect with Harshitha Mende on LinkedIn"
            title="Connect on LinkedIn"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg,#0077B5,#005885)' }}
            whileHover={{ scale: 1.15, y: -3, boxShadow: '0 6px 24px rgba(0,119,181,0.55)' }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </motion.a>
          <motion.a
            href="mailto:harshithamende2619@gmail.com"
            aria-label="Email Harshitha Mende"
            title="Send Email"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg"
            style={{ background: 'linear-gradient(135deg,#14b8a6,#0d9488)' }}
            whileHover={{ scale: 1.15, y: -3, boxShadow: '0 6px 24px rgba(20,184,166,0.5)' }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </motion.a>
        </div>

        {/* Copyright */}
        <p className="text-white/30 text-xs text-center">
          © {year} Harshitha Mende. All Rights Reserved.
        </p>
      </div>

      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
    </footer>
  );
}
