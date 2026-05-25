'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { navItems } from './Sidebar';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function MobileNav({ activeTab, setActiveTab }: MobileNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-dark-surface/90 backdrop-blur-md border-t border-dark-border z-40 flex items-center justify-around px-2 pb-safe">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-xs font-medium relative outline-none ${
              isActive ? 'text-white' : 'text-dark-text-muted'
            }`}
          >
            {/* Sliding Indicator (Top border or subtle highlight) */}
            {isActive && (
              <motion.div
                layoutId="active-mobile-nav-bg"
                className="absolute top-0 left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-neon-purple to-neon-blue rounded-full"
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              />
            )}
            
            {/* Animated bubble behind active icon */}
            {isActive && (
              <motion.div
                layoutId="active-mobile-bubble"
                className="absolute inset-x-3 inset-y-2 bg-neon-purple/10 rounded-xl -z-10"
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              />
            )}

            {/* Icon */}
            <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-neon-purple' : 'text-dark-text-muted'}`} />

            {/* Label */}
            <span className="scale-90 font-sans">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
