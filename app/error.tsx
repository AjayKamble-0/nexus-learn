'use client';

import React, { useEffect } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error details safely to the dashboard console
    console.error('Next-Gen Dashboard error boundary:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-dark-bg text-foreground flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full glass-panel border border-red-500/25 rounded-3xl p-8 space-y-6 shadow-2xl shadow-red-500/5 relative overflow-hidden">
        {/* Dynamic decorative backdrop glow */}
        <div className="absolute -top-12 -left-12 w-24 h-24 bg-red-500/10 rounded-full blur-xl pointer-events-none" />
        
        {/* Danger Header Icon */}
        <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white font-sans">Something went wrong!</h2>
          <p className="text-sm text-dark-text-muted font-sans leading-relaxed">
            The dashboard application encountered a rendering issue or Supabase network timeout. Please verify configuration parameters.
          </p>
          <div className="bg-dark-bg/60 border border-dark-border p-3 rounded-lg text-left overflow-x-auto mt-4">
            <span className="text-[10px] font-mono text-red-400 font-bold block">ERROR DETAILS:</span>
            <code className="text-xs font-mono text-dark-text-muted block break-all mt-1">
              {error.message || 'Unknown routing error occurred.'}
            </code>
          </div>
        </div>

        {/* Retry Button */}
        <button
          onClick={() => reset()}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-sans font-bold hover:opacity-90 transition-opacity active:scale-[0.98] outline-none"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reload Dashboard</span>
        </button>
      </div>
    </div>
  );
}
