import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('placeholder')) {
    // If not configured, we'll return a dummy client or handle it in the fetching logic
    console.warn('Supabase URL or Anon Key is missing or using placeholder values. Using mock data instead.');
  }

  return createServerClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignored if called from a Server Component.
          }
        },
      },
    }
  );
}

// We will also export a helper to fetch courses with a mock fallback
import { Course } from './types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Code2',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'TypeScript Mastery',
    progress: 45,
    icon_name: 'FileCode',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'System Design Fundamentals',
    progress: 30,
    icon_name: 'Network',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Database Architecture',
    progress: 88,
    icon_name: 'Database',
    created_at: new Date().toISOString(),
  },
];

export async function getCourses(): Promise<{ data: Course[] | null; error: any; isMock: boolean }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('placeholder') || supabaseAnonKey.includes('placeholder')) {
    // Simulate a brief delay to demonstrate the loading skeletons
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return { data: MOCK_COURSES, error: null, isMock: true };
  }

  try {
    const supabase = await createClient();
    // Simulate minor delay to show the skeleton loaders beautifully
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Supabase query error:', error);
      return { data: MOCK_COURSES, error: error.message, isMock: true };
    }

    return { data, error: null, isMock: false };
  } catch (err: any) {
    console.error('Failed to connect to Supabase:', err);
    return { data: MOCK_COURSES, error: err.message || 'Connection failed', isMock: true };
  }
}
