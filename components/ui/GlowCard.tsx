'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'purple' | 'blue' | 'pink' | 'all';
}

export default function GlowCard({ 
  children, 
  className = '', 
  glowColor = 'purple' 
}: GlowCardProps) {
  
  // Map card color classes
  const glowBorderClass = {
    purple: 'from-neon-purple/50 to-transparent',
    blue: 'from-neon-blue/50 to-transparent',
    pink: 'from-neon-pink/50 to-transparent',
    all: 'from-neon-purple/40 via-neon-pink/30 to-neon-blue/40'
  }[glowColor];

  const meshClass = {
    purple: 'card-mesh-purple',
    blue: 'card-mesh-blue',
    pink: 'card-mesh-pink',
    all: 'mesh-glow'
  }[glowColor];

  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative rounded-2xl bg-dark-card border border-dark-border/80 overflow-hidden glass-panel group p-6 flex flex-col justify-between h-full ${meshClass} noise-bg ${className}`}
    >
      {/* Outer border glow - animated with opacity and transform to prevent layout shift */}
      <div 
        className={`absolute inset-0 rounded-2xl p-[1.5px] bg-gradient-to-tr ${glowBorderClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0`}
        style={{
          content: '""',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
        }}
      />

      {/* Inside background radial gradient on hover */}
      <div className="absolute inset-0 bg-[radial-gradient(800px_at_center,rgba(168,85,247,0.06),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

      {/* Actual content of the card */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
}
