import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import ParticleBackground from './components/ParticleBackground';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import Profile from './sections/Profile';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

/**
 * Root App component
 * - Manages loading screen state
 * - Handles dark/light mode toggle (default: dark)
 * - Renders all sections in order
 */
export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-navy-900 text-white"
          style={{ minHeight: '100vh', position: 'relative' }}
        >
          {/* Ambient particle canvas */}
          <ParticleBackground />

          {/* Navigation */}
          <Navbar />

          {/* Main content */}
          <main className="relative z-10">
            <Hero />
            <Profile />
            <Experience />
            <Education />
            <Certifications />
            <Skills />
            <Achievements />
            <Contact />
          </main>

          {/* Footer */}
          <div className="relative z-10">
            <Footer />
          </div>

          {/* Fixed gradient background mesh */}
          <div
            className="fixed inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(20,184,166,0.08) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 90% 90%, rgba(14,165,233,0.06) 0%, transparent 60%)',
              zIndex: 0,
            }}
          />
        </motion.div>
      )}
    </>
  );
}
