import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

/**
 * Props:
 *  - title, subtitle, onClick, emoji (or icon)
 */
export default function AnimatedCard({ title, subtitle, onClick, emoji }) {
  return (
    <Tilt
      glareEnable={true}
      glareMaxOpacity={0.12}
      scale={1.02}
      transitionSpeed={400}
      className="w-full"
    >
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="w-full text-left rounded-2xl p-6 md:p-8 bg-gradient-to-br from-[#1A1F2B] to-[#111316] border border-slate-700 shadow-xl hover:shadow-2xl"
        aria-label={title}
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 text-4xl">{emoji}</div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm md:text-base text-slate-300">{subtitle}</p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm text-slate-200 font-medium">
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-accent to-deep text-xs">Open</span>
              <span className="opacity-70">→</span>
            </div>
          </div>
        </div>
      </motion.button>
    </Tilt>
  );
}
