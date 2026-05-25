import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'NexusLearn — Next-Gen Student Learning Dashboard',
  description: 'Explore active courses, daily learning streaks, and detailed activity metrics inside our premium, dark-mode education hub powered by Supabase and Framer Motion.',
  keywords: ['nexus-learn', 'student dashboard', 'nextjs', 'supabase', 'framer-motion', 'learning tracker'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans bg-dark-bg text-foreground min-h-screen flex flex-col`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
