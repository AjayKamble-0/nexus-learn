import React from 'react';
import SkeletonCard from '@/components/ui/SkeletonCard';

export default function Loading() {
  return (
    <div className="min-h-screen bg-dark-bg text-foreground flex flex-col md:flex-row pb-16 md:pb-0 animate-pulse">
      {/* Sidebar Placeholder */}
      <div className="hidden md:block w-64 border-r border-dark-border bg-dark-surface/60 h-screen sticky top-0" />

      {/* Main Content Area Placeholder */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header Bar Placeholder */}
        <header className="h-20 border-b border-dark-border/40 bg-dark-surface/40 flex items-center justify-between px-8" />

        {/* Bento Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8 max-w-7xl mx-auto w-full">
          {/* Hero Card Placeholder */}
          <div className="col-span-1 md:col-span-2 h-[200px] rounded-2xl bg-dark-card/60 border border-dark-border/40" />
          
          {/* Activity Heatmap Card Placeholder */}
          <div className="col-span-1 lg:row-span-2 h-[250px] lg:h-[400px] rounded-2xl bg-dark-card/60 border border-dark-border/40" />

          {/* Courses Loading indicators */}
          <div className="col-span-full h-6 w-32 bg-dark-card/60 rounded" />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  );
}
