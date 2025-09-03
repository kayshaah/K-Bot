// src/components/ui/back-button.tsx
'use client';

import { useRouter } from 'next/navigation';
import { Button } from './button';
import { ArrowLeft } from 'lucide-react';

export function BackButton({ href }: { href: string }) {
  const router = useRouter();

  const goBack = () => {
    // If there's history, go back, otherwise push to the href
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(href);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="absolute top-6 left-6 z-20 h-10 w-10 text-muted-foreground hover:bg-muted hover:text-foreground"
      onClick={goBack}
    >
      <ArrowLeft className="h-5 w-5" />
    </Button>
  );
}
