'use client';

import { motion, Variants } from 'framer-motion';

interface BentoGridProps {
  children: React.ReactNode;
}

export const gridContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05
    }
  }
};

export const gridItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 16
    }
  }
};

export default function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.main
      variants={gridContainerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 md:p-8 max-w-7xl mx-auto w-full"
    >
      {children}
    </motion.main>
  );
}
