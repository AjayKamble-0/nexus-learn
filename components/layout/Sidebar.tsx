'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Settings, 
  User, 
  ChevronLeft, 
  ChevronRight,
  GraduationCap
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Automatically collapse on tablet width (768px to 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setIsCollapsed(false);
      }
    };

    handleResize(); // run on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <aside 
      className={`hidden md:flex flex-col h-screen sticky top-0 border-r border-dark-border bg-dark-surface transition-all duration-300 z-30 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Logo Header */}
      <div className="flex items-center justify-between h-20 px-6 border-b border-dark-border">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex items-center justify-center p-2 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-blue text-white shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-lg font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent font-sans tracking-wide uppercase"
            >
              NexusLearn
            </motion.span>
          )}
        </div>
      </div>

      {/* Navigation menu list */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors relative group outline-none ${
                isActive ? 'text-white' : 'text-dark-text-muted hover:text-white'
              }`}
            >
              {/* Sliding Background Indicator */}
              {isActive && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-gradient-to-r from-neon-purple/15 to-neon-blue/5 rounded-xl border border-neon-purple/20"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              {/* Icon */}
              <div className={`relative z-10 shrink-0 ${isActive ? 'text-neon-purple' : 'group-hover:text-neon-purple transition-colors'}`}>
                <Icon className="w-5 h-5" />
              </div>

              {/* Label */}
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="relative z-10 whitespace-nowrap font-sans"
                >
                  {item.label}
                </motion.span>
              )}

              {/* Hover Glow Dot (Collapsed mode tooltips or feedback) */}
              {isCollapsed && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-dark-card border border-dark-border text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle button at the bottom */}
      <div className="p-4 border-t border-dark-border flex justify-end">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg bg-dark-card border border-dark-border hover:bg-dark-hover text-dark-text-muted hover:text-white transition-colors"
          aria-label="Toggle Sidebar"
        >
          {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </aside>
  );
}
