# NexusLearn — Next-Gen Student Learning Dashboard

NexusLearn is a high-fidelity, highly animated **Student Dashboard** prototype built for a futuristic education platform. It features deep dark-mode visuals, a responsive Bento Grid layout, hardware-accelerated Framer Motion animations, and a secure Supabase database connection fetched via Next.js React Server Components (RSC).

---

## 🚀 Key Features & Architectural Decisions

### 1. Hybrid Component Architecture (Server vs. Client Split)
To optimize loading speeds and security, the application split is carefully managed:
* **Server Components (RSC)**: 
  * `app/page.tsx` & `components/dashboard/CoursesSection.tsx` handle fetching data securely from Supabase on the server side. Because database connections are handled strictly on the server, credentials like API keys are kept entirely hidden from the browser.
* **Client Components**:
  * Visual feedback wrappers (`GlowCard`, `ProgressBar`, `Sidebar`, `MobileNav`) use Framer Motion features such as spring physics and `layoutId` layout animations, requiring client-side reactivity.
  * Tab navigation switches dynamically and renders interactive view modules.

### 2. Live Database Connection & Offline Fallback
Instead of hardcoding details, active course data is retrieved dynamically:
* Connects securely using `@supabase/ssr` to query the `courses` table.
* **Graceful Fallback Mode**: If Supabase environment variables are missing, invalid, or database connection fails, the dashboard automatically falls back to an offline simulated database, printing an amber `MOCK MODE` warning banner while maintaining 100% layout fidelity.

### 3. Butter-Smooth Animations & Repaint Prevention
Every animation is optimized for a hardware-accelerated, zero-layout-shift experience:
* **Staggered Entry Grid**: The Bento tiles stagger in sequentially when mounting.
* **GPU-Accelerated Hover Effects**: Bento tiles scale up 2% on hover, and reveal high-contrast gradient borders. This is achieved by animating `scale` and `opacity` properties exclusively, ensuring the browser prevents layout repaints and stays at a consistent 60+ FPS.
* **Fluid Navigation Slides**: Selecting side navigation tabs uses Framer Motion's `layoutId` to slide the background highlighting bubble smoothly.
* **Dynamic Progress Indicators**: Progress bars animate from `0%` to their target progress values on initial mount using spring physics.

---

## 🛠️ Database Configuration (Supabase)

1. Create a free project on [Supabase](https://supabase.com/).
2. Open the SQL editor in your Supabase dashboard and run the database setup query:

```sql
CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  progress integer NOT NULL DEFAULT 0,
  icon_name text NOT NULL DEFAULT 'BookOpen',
  created_at timestamptz DEFAULT now()
);

-- Seed Data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('TypeScript Mastery', 45, 'FileCode'),
  ('System Design Fundamentals', 30, 'Network'),
  ('Database Architecture', 88, 'Database');
```

---

## ⚙️ Project Setup

### 1. Environment Configuration
Duplicate the example environment file and insert your Supabase URL and Anon key:
```bash
cp .env.example .env.local
```

Inside `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 2. Local Installation
Install the project dependencies and launch the development server:
```bash
# Install dependencies
npm install

# Start local server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the dashboard!

---

## 📐 Responsive Breakpoints
* **Desktop (> 1024px)**: Full Bento Grid configuration with the sidebar visible and collapsible.
* **Tablet (768px - 1024px)**: Sidebar collapses to icons-only to maximize screen real estate. The Bento Grid shifts to a 2-column layout.
* **Mobile (< 768px)**: Sidebar hidden; navigation moves to a sliding bottom utility bar. The Bento Grid stacks vertically into a single scrolling layout.
