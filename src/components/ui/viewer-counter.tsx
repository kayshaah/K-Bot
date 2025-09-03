// src/components/ui/viewer-counter.tsx
'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ViewerCounter({ isVisible }: { isVisible: boolean }) {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isVisible) {
      setShow(false);
      return;
    }

    const timer = setTimeout(() => setShow(true), 2000);

    // Using localStorage to persist the count and a random start
    let storedCount = parseInt(localStorage.getItem('viewCount') || '0', 10);
    if (storedCount === 0) {
      storedCount = Math.floor(Math.random() * (2000 - 1500 + 1)) + 1500;
    }
    storedCount += 1;
    localStorage.setItem('viewCount', storedCount.toString());
    setCount(storedCount);

    return () => {
      clearTimeout(timer);
    };
  }, [isVisible]);

  if (!show || !isVisible || count === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'fixed top-4 right-4 md:top-6 md:right-6 z-50 flex items-center gap-2 rounded-full border border-border/50 bg-background/70 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium text-foreground shadow-lg backdrop-blur-sm transition-opacity duration-500 animate-view-counter-glow',
        show ? 'opacity-100' : 'opacity-0'
      )}
    >
      <Eye className="h-4 w-4 text-primary" />
      <span>{count.toLocaleString()}</span>
    </div>
  );
}
