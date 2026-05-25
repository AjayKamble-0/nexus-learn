'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0 to 100
  colorClass?: string;
}

export default function ProgressBar({ 
  progress, 
  colorClass = 'bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue' 
}: ProgressBarProps) {
  // Clamp progress to 0-100 range
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-dark-text-muted">Progress</span>
        <span className="text-xs font-bold text-white bg-dark-hover px-2 py-0.5 rounded-full border border-dark-border">
          {clampedProgress}%
        </span>
      </div>
      
      {/* Outer track */}
      <div className="w-full h-2.5 bg-dark-bg/80 border border-dark-border/40 rounded-full overflow-hidden relative">
        {/* Animated fill track */}
        <motion.div
          className={`h-full rounded-full ${colorClass} relative`}
          initial={{ width: '0%' }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ 
            type: 'spring', 
            stiffness: 60, 
            damping: 15,
            delay: 0.3 // delay to allow card stagger to settle first
          }}
        >
          {/* Subtle running glow overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] w-1/2 animate-[shimmer_2s_infinite]" />
        </motion.div>
      </div>
    </div>
  );
}
