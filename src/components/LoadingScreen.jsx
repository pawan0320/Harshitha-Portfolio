import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * DNA Helix Loading Screen
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return p + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  // Helix dots
  const helixDots = Array.from({ length: 24 }, (_, i) => {
    const t = (i / 24) * Math.PI * 6;
    const x = Math.cos(t) * 24;
    const y = (i / 24) * 120;
    return { x, y, strand: i % 2 };
  });

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-900"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated DNA Helix SVG */}
      <div className="mb-8">
        <svg width="60" height="140" viewBox="-30 0 60 140">
          {/* Strands */}
          <motion.path
            d={helixDots.filter((_, i) => i % 2 === 0).map((d, i) =>
              `${i === 0 ? 'M' : 'L'} ${d.x} ${d.y}`
            ).join(' ')}
            fill="none"
            stroke="#14b8a6"
            strokeWidth="2"
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d={helixDots.filter((_, i) => i % 2 === 1).map((d, i) =>
              `${i === 0 ? 'M' : 'L'} ${d.x} ${d.y}`
            ).join(' ')}
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="2"
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
          {/* Dots */}
          {helixDots.map((d, i) => (
            <motion.circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={3}
              fill={d.strand === 0 ? '#14b8a6' : '#0ea5e9'}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.06 }}
            />
          ))}
          {/* Base pairs */}
          {Array.from({ length: 6 }, (_, i) => {
            const idx = i * 4;
            const a = helixDots[idx];
            const b = helixDots[idx + 1];
            if (!a || !b) return null;
            return (
              <motion.line
                key={i}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke="#7dd3fc"
                strokeWidth="1"
                animate={{ opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            );
          })}
        </svg>
      </div>

      {/* Name */}
      <motion.h1
        className="font-display font-bold text-3xl gradient-text mb-2"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Harshitha Mende
      </motion.h1>
      <p className="text-white/40 text-sm mb-8 font-sans">
        Clinical Research Portfolio
      </p>

      {/* Progress bar */}
      <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-teal-500 to-medical-500 rounded-full"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.02 }}
        />
      </div>
      <p className="text-white/30 text-xs mt-2">{progress}%</p>
    </motion.div>
  );
}
