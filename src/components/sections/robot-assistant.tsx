// src/components/sections/robot-assistant.tsx
'use client';

import { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Lightbulb } from 'lucide-react';

const defaultHints = [
  "I am K-Bot, your guide through this portfolio!",
  "Psst... ask me about my skills!",
  "I can tell you about my education.",
  "Want to see my resume? Just ask!",
  "Ask me where I'm from!",
  "I can connect you to my creator."
];

const RobotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v-2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2" />
        <path d="M12 18v-4" />
        <circle cx="9" cy="14" r=".5" fill="currentColor"/>
        <circle cx="15" cy="14" r=".5" fill="currentColor"/>
    </svg>
);


export function RobotAssistant({ 
  isVisible,
  activeSection,
  onRobotClick,
  position = 'top-left',
  hints = defaultHints
}: { 
  isVisible: boolean;
  activeSection: string | null;
  onRobotClick: () => void;
  position?: 'top-left' | 'top-right';
  hints?: (string | React.ReactNode)[];
}) {
  const randomizedHints = useMemo(() => {
    // This function shuffles the array
    const shuffle = (array: (string | React.ReactNode)[]) => {
      let currentIndex = array.length,  randomIndex;
    
      // While there remain elements to shuffle.
      while (currentIndex !== 0) {
        // Pick a remaining element.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
    
        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
          array[randomIndex], array[currentIndex]];
      }
      return array;
    }
    return shuffle([...hints]);
  }, [hints]);

  const [currentHint, setCurrentHint] = useState(randomizedHints[0]);
  const [showBubble, setShowBubble] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  const shouldRender = isVisible && (activeSection === null || ['contact', 'hobbies', 'skills'].includes(activeSection));

  useEffect(() => {
    // When hints array changes, reset the index and current hint
    setCurrentHint(randomizedHints[0]);
    setHintIndex(0);
  }, [randomizedHints]);

  useEffect(() => {
    if (!shouldRender) {
      setShowBubble(false);
      return;
    };
    
    const interval = setInterval(() => {
        setIsExiting(true);
        setTimeout(() => {
            setHintIndex(prevIndex => {
              const nextIndex = (prevIndex + 1) % randomizedHints.length;
              setCurrentHint(randomizedHints[nextIndex]);
              return nextIndex;
            });
            setIsExiting(false);
        }, 500); // Animation time for exit
    }, 10000); // Time each hint is displayed (increased to 10s)

    const bubbleTimeout = setTimeout(() => setShowBubble(true), 2000);

    return () => {
        clearInterval(interval);
        clearTimeout(bubbleTimeout);
    };
  }, [shouldRender, randomizedHints]);

  if (!shouldRender) {
    return null;
  }

  const positionClasses = {
    'top-left': 'top-6 left-6',
    'top-right': 'top-6 right-6'
  }

  const bubblePositionClasses = {
    'top-left': {
      wrapper: 'left-0',
      tail: 'left-8 -top-1.5'
    },
    'top-right': {
      wrapper: 'right-0',
      tail: 'right-8 -top-1.5'
    }
  }

  return (
    <div className={cn(
        "fixed z-50 transition-all duration-700 ease-out",
        positionClasses[position],
        shouldRender ? "opacity-100 translate-x-0" : (position === 'top-left' ? "opacity-0 -translate-x-full" : "opacity-0 translate-x-full")
    )}>
        <div 
          className="relative animate-float-subtle"
        >
            <div className="h-20 w-20 text-primary drop-shadow-[0_4px_10px_hsl(var(--primary)/0.4)] cursor-pointer" onClick={onRobotClick}>
                <RobotIcon />
            </div>
             {showBubble && (
                <div className={cn(
                    "absolute top-full mt-3 w-48 rounded-lg bg-card border shadow-lg p-3 text-sm text-foreground transition-all duration-500",
                    bubblePositionClasses[position].wrapper,
                    isExiting ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                )}>
                    <Lightbulb className="h-4 w-4 absolute -top-1.5 -left-1.5 text-yellow-400 bg-background rounded-full p-0.5"/>
                    <p>{currentHint}</p>
                    <div className={cn("absolute w-3 h-3 rotate-45 bg-card border-l border-t", bubblePositionClasses[position].tail)}></div>
                </div>
            )}
        </div>
    </div>
  );
}
