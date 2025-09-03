// src/components/ui/section-title.tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionTitle({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <h2 className={cn("text-center text-4xl md:text-5xl font-bold tracking-tight text-foreground", className)}>
      {children}
    </h2>
  );
}
