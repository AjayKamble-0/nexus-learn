'use client';

import React from 'react';
import * as Icons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  fallback?: keyof typeof Icons;
}

export default function DynamicIcon({ name, className = 'w-6 h-6', fallback = 'BookOpen' }: DynamicIconProps) {
  // Look up icon from lucide-react exports
  // Lucide icon names are PascalCase in imports (e.g. Code2, FileCode, Network, Database)
  const IconComponent = (Icons as any)[name] || (Icons as any)[fallback];

  if (!IconComponent) {
    return <Icons.BookOpen className={className} />;
  }

  return <IconComponent className={className} />;
}
