'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { gridItemVariants } from './BentoGrid';
import GlowCard from '../ui/GlowCard';
import { Calendar, CheckCircle2 } from 'lucide-react';

export default function ActivityTile() {
  // Generate 12 weeks of activity data (84 days)
  // Each day has an intensity from 0 to 4
  const activityData = [
    [0, 1, 0, 3, 2, 4, 1], // Week 1
    [2, 0, 1, 0, 0, 3, 2], // Week 2
    [4, 3, 2, 1, 2, 0, 1], // Week 3
    [1, 0, 3, 4, 3, 2, 0], // Week 4
    [0, 2, 1, 0, 1, 3, 4], // Week 5
    [3, 4, 2, 3, 2, 1, 2], // Week 6
    [1, 0, 0, 4, 0, 2, 1], // Week 7
    [2, 3, 1, 2, 3, 4, 0], // Week 8
    [0, 1, 4, 0, 2, 3, 1], // Week 9
    [3, 2, 1, 4, 3, 2, 2], // Week 10
    [2, 4, 3, 1, 0, 2, 4], // Week 11
    [4, 3, 4, 2, 3, 4, 3], // Week 12 (Current week)
  ];

  // Helper to resolve cell styling based on contribution level (intensity)
  const getCellColor = (intensity: number) => {
    switch (intensity) {
      case 1: return 'bg-neon-purple/20 border-neon-purple/10';
      case 2: return 'bg-neon-purple/45 border-neon-purple/20';
      case 3: return 'bg-neon-purple/70 border-neon-purple/30';
      case 4: return 'bg-gradient-to-tr from-neon-purple to-neon-blue border-neon-blue/30 shadow-sm shadow-neon-purple/30';
      default: return 'bg-dark-bg/60 border-dark-border/40';
    }
  };

  const weekdays = ['Mon', 'Wed', 'Fri', 'Sun'];

  return (
    <motion.div variants={gridItemVariants} className="md:col-span-2 lg:col-span-1 lg:row-span-2">
      <GlowCard glowColor="purple" className="h-full flex flex-col justify-between">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-neon-purple mb-1">
            <Calendar className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Learning Index</span>
          </div>
          <h2 className="text-lg font-bold text-white font-sans">Weekly Consistency</h2>
          <p className="text-xs text-dark-text-muted font-sans mt-0.5">
            Your study hours over the past 12 weeks
          </p>
        </div>

        {/* Contribution Heatmap Container */}
        <div className="flex-1 flex flex-col justify-center my-4">
          <div className="flex gap-2.5 items-end justify-center w-full">
            {/* Days of week labels */}
            <div className="flex flex-col justify-between h-[120px] text-[9px] text-dark-text-muted/60 font-mono pr-1 pb-1">
              <span>M</span>
              <span>W</span>
              <span>F</span>
              <span>S</span>
            </div>

            {/* Grid of squares */}
            <div className="flex gap-[6px]">
              {activityData.map((week, wIndex) => (
                <div key={wIndex} className="flex flex-col gap-[6px]">
                  {week.map((intensity, dIndex) => (
                    <motion.div
                      key={dIndex}
                      className={`w-[12px] h-[12px] rounded-[3px] border ${getCellColor(intensity)} cursor-pointer relative group`}
                      whileHover={{ scale: 1.3, zIndex: 20 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    >
                      {/* Tooltip on Hover */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-dark-card border border-dark-border text-white text-[9px] font-mono rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap pointer-events-none z-50">
                        Week {wIndex + 1}: {intensity > 0 ? `${intensity * 1.5} hrs` : 'No study'}
                      </span>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Info Footer */}
        <div className="pt-4 border-t border-dark-border/40 mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-neon-blue" />
            <span className="text-xs text-dark-text-muted font-sans">Active this week: 5 days</span>
          </div>

          {/* Color Key Guide */}
          <div className="flex items-center gap-1">
            <span className="text-[9px] text-dark-text-muted/50 font-mono">Less</span>
            <div className="w-2.5 h-2.5 rounded-[2px] bg-dark-bg/60 border border-dark-border/40" />
            <div className="w-2.5 h-2.5 rounded-[2px] bg-neon-purple/20" />
            <div className="w-2.5 h-2.5 rounded-[2px] bg-neon-purple/55" />
            <div className="w-2.5 h-2.5 rounded-[2px] bg-neon-purple to-neon-blue" />
            <span className="text-[9px] text-dark-text-muted/50 font-mono">More</span>
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}
