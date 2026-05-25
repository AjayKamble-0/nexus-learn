'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Course } from '@/lib/supabase/types';
import { gridItemVariants } from './BentoGrid';
import GlowCard from '../ui/GlowCard';
import DynamicIcon from '../ui/DynamicIcon';
import { ArrowUpRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  // Rotate colors between purple, blue, and pink for visual diversity
  const glowColors: ('purple' | 'blue' | 'pink')[] = ['purple', 'blue', 'pink'];
  const glowColor = glowColors[index % glowColors.length];

  const iconBgClasses = {
    purple: 'bg-neon-purple/10 border-neon-purple/20 text-neon-purple',
    blue: 'bg-neon-blue/10 border-neon-blue/20 text-neon-blue',
    pink: 'bg-neon-pink/10 border-neon-pink/20 text-neon-pink'
  }[glowColor];

  return (
    <motion.div 
      variants={gridItemVariants} 
      className="col-span-1"
    >
      <GlowCard 
        glowColor={glowColor} 
        className="h-[190px] flex flex-col justify-between"
      >
        {/* Top Header Section */}
        <div className="flex items-start justify-between">
          <div className={`p-3 rounded-xl border ${iconBgClasses} transition-all duration-300 group-hover:scale-110`}>
            <DynamicIcon name={course.icon_name} fallback="BookOpen" className="w-6 h-6" />
          </div>
          
          <button 
            className="p-1.5 rounded-full bg-dark-bg/60 border border-dark-border text-dark-text-muted hover:text-white hover:border-white/20 transition-all duration-200"
            aria-label="Open Course"
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Content Section */}
        <div className="space-y-1 mt-4 flex-1">
          <h3 className="font-bold text-white font-sans text-base leading-snug line-clamp-1 group-hover:text-neon-blue transition-colors duration-200">
            {course.title}
          </h3>
          <p className="text-xs text-dark-text-muted font-sans font-medium">
            Active Study
          </p>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full mt-4">
          <ProgressBar progress={course.progress} />
        </div>
      </GlowCard>
    </motion.div>
  );
}

// Import ProgressBar inside the file to ensure component self-sufficiency
import ProgressBar from '../ui/ProgressBar';
