'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles, Trophy, Award } from 'lucide-react';
import { gridItemVariants } from './BentoGrid';
import GlowCard from '../ui/GlowCard';

interface HeroTileProps {
  userName?: string;
  streakCount?: number;
}

export default function HeroTile({ userName = 'Alex', streakCount = 7 }: HeroTileProps) {
  // Current date formatting for premium header context
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <motion.div variants={gridItemVariants} className="md:col-span-2">
      <GlowCard glowColor="all" className="h-full flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="space-y-3 flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-xs font-semibold text-neon-purple font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LEVEL 4 LEARNER</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans">
            Welcome back, <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue bg-clip-text text-transparent">{userName}</span>!
          </h1>
          
          <p className="text-dark-text-muted text-sm max-w-md font-sans leading-relaxed">
            Ready to expand your skillset today? You have 4 active courses, and your database connection is live. Keep up the great work!
          </p>
          
          <div className="text-xs text-dark-text-muted/70 font-mono mt-2">
            Today is {currentDate}
          </div>
        </div>

        {/* Learning Streak Indicator */}
        <div className="flex items-center gap-4 bg-dark-bg/60 border border-dark-border/40 p-4 rounded-2xl shrink-0 self-stretch md:self-auto justify-between md:justify-start">
          <div className="space-y-1">
            <span className="text-xs font-medium text-dark-text-muted uppercase tracking-wider block">Daily Streak</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-white font-sans">{streakCount}</span>
              <span className="text-xs font-bold text-neon-pink">DAYS</span>
            </div>
          </div>
          
          <div className="relative">
            {/* Pulsing glow ring around the streak icon */}
            <motion.div 
              className="absolute inset-0 bg-neon-pink/20 rounded-full blur-md"
              animate={{ 
                scale: [1, 1.25, 1],
                opacity: [0.5, 0.8, 0.5] 
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Breathing fire icon */}
            <motion.div
              className="relative p-3 rounded-full bg-gradient-to-tr from-neon-pink to-orange-500 text-white shadow-lg shadow-neon-pink/30 flex items-center justify-center cursor-pointer"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.15 }}
            >
              <Flame className="w-6 h-6 fill-white/10" />
            </motion.div>
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}
