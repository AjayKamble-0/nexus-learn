'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  Search, 
  Bell, 
  ChevronRight,
  Sparkles,
  BookOpen,
  BarChart3,
  Settings as SettingsIcon,
  User as UserIcon
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Custom placeholders for tabs to make the app feel complete and interactive
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return children;
        
      case 'courses':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="p-8 max-w-7xl mx-auto w-full text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-neon-blue/15 border border-neon-blue/20 text-neon-blue flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">My Active Courses</h2>
            <p className="text-dark-text-muted max-w-md mx-auto text-sm">
              Manage and resume your learning pathways. Select a course tile from the main dashboard to view curriculum highlights and complete lectures.
            </p>
          </motion.div>
        );

      case 'analytics':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="p-8 max-w-7xl mx-auto w-full text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-neon-purple/15 border border-neon-purple/20 text-neon-purple flex items-center justify-center mx-auto">
              <BarChart3 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">Performance Analytics</h2>
            <p className="text-dark-text-muted max-w-md mx-auto text-sm">
              Study habits, lecture retention statistics, and activity analysis are computed here. Your consistency index is currently rated at 94%.
            </p>
          </motion.div>
        );

      case 'settings':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="p-8 max-w-7xl mx-auto w-full text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-dark-hover border border-dark-border text-white flex items-center justify-center mx-auto">
              <SettingsIcon className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">System Settings</h2>
            <p className="text-dark-text-muted max-w-md mx-auto text-sm">
              Configure system themes, notification updates, API connection states, and credentials. Currently integrated using Next.js App router.
            </p>
          </motion.div>
        );

      case 'profile':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="p-8 max-w-7xl mx-auto w-full text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-neon-pink/15 border border-neon-pink/20 text-neon-pink flex items-center justify-center mx-auto">
              <UserIcon className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">User Profile</h2>
            <p className="text-dark-text-muted max-w-md mx-auto text-sm">
              Alex J. — Level 4 Learner. Managing 4 active lecture cycles. View certifications, achievements, and course completion tokens.
            </p>
          </motion.div>
        );

      default:
        return children;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-dark-bg mesh-glow overflow-x-hidden pb-16 md:pb-0">
      {/* Sidebar for Desktop / Tablet */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-h-screen relative z-10 overflow-x-hidden">
        
        {/* Header bar */}
        <header className="h-20 border-b border-dark-border/60 bg-dark-surface/60 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-6 md:px-8">
          {/* Logo element visible on mobile */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="p-1.5 rounded-lg bg-gradient-to-tr from-neon-purple to-neon-blue text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent font-sans uppercase">
              NexusLearn
            </span>
          </div>

          {/* Search bar placeholder */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-dark-card border border-dark-border text-dark-text-muted hover:border-dark-border/80 transition-colors w-72">
            <Search className="w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search lectures..." 
              className="bg-transparent text-xs text-white border-none outline-none placeholder-dark-text-muted/60 w-full font-sans"
              disabled
            />
          </div>

          {/* User profile actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-xl bg-dark-card border border-dark-border text-dark-text-muted hover:text-white transition-colors relative">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-pink shadow-sm shadow-neon-pink" />
            </button>
            
            <div className="flex items-center gap-3 pl-2 border-l border-dark-border/80">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-purple via-neon-pink to-orange-400 p-[1px] shadow-sm shadow-neon-purple/20">
                <div className="w-full h-full rounded-[11px] bg-dark-card flex items-center justify-center font-bold text-white text-xs font-mono">
                  AL
                </div>
              </div>
              <div className="hidden md:block">
                <div className="text-xs font-bold text-white font-sans leading-none mb-0.5">Alex</div>
                <div className="text-[10px] text-dark-text-muted font-mono leading-none">ID: 48922</div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic content render area */}
        <div className="flex-1 w-full relative">
          <AnimatePresence mode="wait">
            <div className="w-full h-full py-4 md:py-6">
              {renderTabContent()}
            </div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation bar for Mobile */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
