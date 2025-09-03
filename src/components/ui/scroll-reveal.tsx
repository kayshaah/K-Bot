// src/components/ui/scroll-reveal.tsx
"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
}

export function ScrollReveal({
  children,
  className,
  as: Component = "div",
  delay = 0,
  yOffset = 20,
  xOffset = 0,
}: ScrollRevealProps) {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Set visibility based on whether the element is intersecting
          setVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    const { current } = domRef;
    if (current) {
      observer.observe(current);
    }

    // No need to unobserve, so we can track entering and leaving
    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, []);

  return (
    <Component
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0",
        className
      )}
      style={{
        transform: isVisible ? "translateY(0) translateX(0)" : `translateY(${yOffset}px) translateX(${xOffset}px)`,
        transitionDelay: `${delay}ms`,
      }}
      ref={domRef}
    >
      {children}
    </Component>
  );
}
