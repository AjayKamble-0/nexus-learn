'use client';

import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-dark-card border border-dark-border/40 p-6 flex flex-col justify-between h-[190px] animate-pulse">
      {/* Top Section */}
      <div className="flex items-start justify-between">
        {/* Icon placeholder */}
        <div className="w-12 h-12 rounded-xl bg-dark-hover border border-dark-border/60" />
        {/* Actions placeholder */}
        <div className="w-6 h-6 rounded-full bg-dark-hover" />
      </div>

      {/* Middle Title Section */}
      <div className="space-y-2 mt-4 flex-1">
        <div className="h-4 bg-dark-hover rounded w-3/4" />
        <div className="h-3 bg-dark-hover/60 rounded w-1/2" />
      </div>

      {/* Bottom Progress Section */}
      <div className="w-full mt-6">
        <div className="flex items-center justify-between mb-2">
          <div className="h-3 bg-dark-hover rounded w-12" />
          <div className="h-4 bg-dark-hover rounded w-8" />
        </div>
        <div className="w-full h-2.5 bg-dark-hover/40 rounded-full" />
      </div>
    </div>
  );
}
