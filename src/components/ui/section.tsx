// src/components/ui/section.tsx
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id: string;
}) {
  return (
    <section id={id} className={cn("min-h-screen py-20 md:py-28", className)}>
      <div className="container mx-auto px-4">{children}</div>
    </section>
  );
}
