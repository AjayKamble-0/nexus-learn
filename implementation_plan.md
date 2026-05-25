# NexusLearn — Student Dashboard Implementation Plan

## Overview

Build a **high-fidelity Next.js Student Dashboard** with Supabase data fetching, Framer Motion animations, Tailwind CSS styling, and a dark-mode Bento Grid layout. This is a full-stack prototype with server-rendered data and premium UX.

---

## Tech Stack

| Tool | Version/Package |
|------|----------------|
| Next.js | 14+ (App Router) |
| Supabase | `@supabase/ssr` + `@supabase/supabase-js` |
| Tailwind CSS | v3 |
| Framer Motion | v11 |
| Lucide React | latest |
| TypeScript | strict |

---

## Project Structure

```
nexus-learn/
├── app/
│   ├── layout.tsx              # Root layout with font + metadata
│   ├── page.tsx                # Main dashboard page (Server Component)
│   ├── loading.tsx             # Root loading state
│   └── error.tsx               # Root error boundary
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Collapsible nav sidebar
│   │   └── MobileNav.tsx       # Mobile bottom nav
│   ├── dashboard/
│   │   ├── BentoGrid.tsx       # Grid container with stagger animation
│   │   ├── HeroTile.tsx        # Welcome + streak tile
│   │   ├── CourseCard.tsx      # Individual course tile
│   │   ├── ActivityTile.tsx    # Contribution/activity chart tile
│   │   └── CoursesSection.tsx  # Wrapper that fetches + renders courses
│   ├── ui/
│   │   ├── ProgressBar.tsx     # Animated progress bar
│   │   ├── SkeletonCard.tsx    # Pulsing skeleton loader
│   │   ├── GlowCard.tsx        # Reusable animated card wrapper
│   │   └── DynamicIcon.tsx     # Dynamic Lucide icon renderer
├── lib/
│   ├── supabase/
│   │   ├── server.ts           # Server-side Supabase client
│   │   └── types.ts            # TypeScript interfaces for DB types
│   └── utils.ts                # Utility helpers
├── .env.local                  # Supabase secrets (not committed)
├── .env.example                # Template for env vars
└── README.md
```

---

## Proposed Changes

### [NEW] Project Initialization
- Run `npx create-next-app@latest` with TypeScript, Tailwind, App Router
- Install: `framer-motion`, `@supabase/ssr`, `@supabase/supabase-js`, `lucide-react`

---

### [NEW] Supabase Integration — `lib/supabase/`

#### [NEW] server.ts
- Creates a server-side Supabase client using `createServerClient` from `@supabase/ssr`
- Uses `cookies()` from `next/headers`

#### [NEW] types.ts
- `Course` interface: `{ id, title, progress, icon_name, created_at }`
- `UserProfile` interface for future extensibility

---

### [NEW] Layout Components — `components/layout/`

#### [NEW] Sidebar.tsx (Client Component)
- Uses `layoutId` Framer Motion for nav highlight animation
- Collapsible: full text on desktop, icons-only on tablet
- State: `isCollapsed` toggled by a button
- Nav items: Dashboard, Courses, Progress, Settings, Profile

#### [NEW] MobileNav.tsx (Client Component)
- Bottom navigation bar on mobile (`< 768px`)
- Framer Motion tap animations

---

### [NEW] Dashboard Tiles — `components/dashboard/`

#### [NEW] BentoGrid.tsx (Client Component)
- Staggered `motion.div` entrance animations using `variants` + `staggerChildren`
- Each child fades in + translates Y from +20px to 0

#### [NEW] HeroTile.tsx
- "Welcome back, [Name]" greeting
- Daily streak counter with fire emoji animation
- Gradient background glow

#### [NEW] CourseCard.tsx (Client Component)
- Receives `Course` data as props
- Dynamic icon via `DynamicIcon`
- Animated progress bar (0 → value on mount)
- Grain/mesh texture overlay
- Hover: scale 1.02, border glow (Framer Motion spring)

#### [NEW] ActivityTile.tsx
- Mock contribution heatmap grid (12 weeks × 7 days)
- Color coded by activity intensity
- Animated on entry

#### [NEW] CoursesSection.tsx (Server Component)
- Fetches courses from Supabase
- Wraps in `<Suspense>` with `SkeletonCard` fallback
- Error boundary with friendly error UI

---

### [NEW] UI Primitives — `components/ui/`

#### [NEW] ProgressBar.tsx (Client Component)
- `useMotionValue` + `useSpring` for smooth animation
- Animates from 0 to `progress` value on mount via `useEffect`
- Glowing gradient fill

#### [NEW] SkeletonCard.tsx
- Pulsing shimmer animation using Tailwind `animate-pulse`
- Matches CourseCard dimensions

#### [NEW] GlowCard.tsx (Client Component)
- Reusable wrapper with Framer Motion hover state
- Spring physics: `stiffness: 300, damping: 20`
- Glowing border on hover

#### [NEW] DynamicIcon.tsx (Client Component)
- Maps `icon_name` string to Lucide icon component
- Fallback to `BookOpen` if not found

---

### [NEW] Pages

#### [NEW] app/page.tsx
- Server Component
- Renders `<Sidebar>` + `<main>` with `<BentoGrid>`
- `<Suspense>` wraps `<CoursesSection>`

#### [NEW] app/loading.tsx
- Full-page skeleton grid

#### [NEW] app/error.tsx
- Client Component with error recovery button

---

### [NEW] Config Files

#### [NEW] .env.example
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

#### [NEW] README.md
- Architecture explanation
- Server/client component split rationale
- Supabase setup instructions
- Challenges faced

---

## Supabase Schema

```sql
CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  progress integer NOT NULL DEFAULT 0,
  icon_name text NOT NULL DEFAULT 'BookOpen',
  created_at timestamptz DEFAULT now()
);

-- Seed data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('TypeScript Mastery', 45, 'FileCode'),
  ('System Design Fundamentals', 30, 'Network'),
  ('Database Architecture', 88, 'Database');
```

---

## Animation Spec

| Element | Animation | Parameters |
|---------|-----------|------------|
| Bento tiles (entry) | Fade + translateY(20px → 0) | stagger 0.1s, spring |
| Card hover scale | 1.0 → 1.02 | spring stiffness:300, damping:20 |
| Card hover glow | opacity 0 → 1 | spring |
| Sidebar nav highlight | layoutId slide | spring |
| Progress bar fill | width 0% → N% | spring stiffness:60, damping:20 |
| Sidebar items | x slide on hover | spring |

---

## Verification Plan

### Automated
- `npm run build` — ensure zero TypeScript errors
- `npm run dev` — verify hot reload works

### Manual
- Desktop: sidebar visible, bento grid full layout
- Tablet: sidebar icon-only mode
- Mobile: bottom nav, single column
- Animation: stagger on load, hover effects
- Supabase: courses render from DB (once env vars provided)
