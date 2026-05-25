import React, { Suspense } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import BentoGrid from '@/components/dashboard/BentoGrid';
import HeroTile from '@/components/dashboard/HeroTile';
import ActivityTile from '@/components/dashboard/ActivityTile';
import CoursesSection from '@/components/dashboard/CoursesSection';
import SkeletonCard from '@/components/ui/SkeletonCard';

// Opt in to dynamic rendering so server client checks request credentials each load
export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <DashboardLayout>
      <BentoGrid>
        {/* Bento Hero Greeting Card (Spans 2 columns on desktop) */}
        <HeroTile userName="Alex" streakCount={7} />
        
        {/* Activity Heatmap Grid Tile (Spans 1 col on desktop, but spans 2 rows) */}
        <ActivityTile />

        {/* Dynamic Courses Sections loading concurrently from Supabase DB */}
        <Suspense fallback={<CoursesSkeleton />}>
          <CoursesSection />
        </Suspense>
      </BentoGrid>
    </DashboardLayout>
  );
}

// Inline fallback loader component matching the visual course card count
function CoursesSkeleton() {
  return (
    <>
      <div className="col-span-full flex items-center justify-between mb-2 mt-4 px-2">
        <div className="h-6 w-32 bg-dark-hover animate-pulse rounded" />
        <div className="h-6 w-24 bg-dark-hover animate-pulse rounded-full" />
      </div>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </>
  );
}
