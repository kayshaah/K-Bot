
// src/components/ui/guided-tour.tsx
'use client';

import { useState, useEffect, useLayoutEffect } from 'react';
import { Button } from './button';
import { X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TourStep = {
  targetId: string;
  title: string;
  content: string;
  icon?: React.ReactNode;
  shape?: 'circle' | 'rectangle';
  padding?: { top: number; right: number; bottom: number; left: number };
};

interface GuidedTourProps {
  steps: TourStep[];
  isVisible: boolean;
  onTourEnd: () => void;
}

const Highlight = ({ step, isVisible }: { step: TourStep | undefined, isVisible: boolean }) => {
    const [style, setStyle] = useState<React.CSSProperties>({});

    useLayoutEffect(() => {
        if (isVisible && step) {
            const targetElement = document.getElementById(step.targetId);
            if (targetElement) {
                const rect = targetElement.getBoundingClientRect();
                const padding = step.padding || { top: 8, right: 8, bottom: 8, left: 8 };

                setStyle({
                    width: `${rect.width + padding.left + padding.right}px`,
                    height: `${rect.height + padding.top + padding.bottom}px`,
                    top: `${rect.top - padding.top}px`,
                    left: `${rect.left - padding.left}px`,
                    borderRadius: step.shape === 'rectangle' ? '0.75rem' : '50%',
                });
            }
        }
    }, [step, isVisible]);

    if (!isVisible || !step) return null;

    return (
        <div
            className="fixed pointer-events-none border-2 border-primary ring-4 ring-primary/30 shadow-2xl transition-all duration-500 ease-in-out"
            style={style}
        />
    );
};

export const GuidedTour = ({ steps, isVisible, onTourEnd }: GuidedTourProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    if (isVisible) {
      setCurrentStepIndex(0);
    }
  }, [isVisible]);

  const currentStep = steps[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      onTourEnd();
    }
  };

  const isLastStep = currentStepIndex === steps.length - 1;

  if (!isVisible || !currentStep) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-fade-in">
        <Highlight step={currentStep} isVisible={isVisible} />

        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-4 z-[101]">
            <div className="bg-card text-card-foreground rounded-lg shadow-2xl border animate-fade-in-down">
                <div className="p-4 space-y-2">
                    <div className="flex items-center gap-2">
                        {currentStep.icon}
                        <h3 className="font-bold text-lg">{currentStep.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{currentStep.content}</p>
                </div>
                <div className="flex justify-between items-center p-2 bg-muted/50 rounded-b-lg">
                    <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-primary/20 hover:text-primary" onClick={onTourEnd}><X className="h-4 w-4"/></Button>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{currentStepIndex + 1} / {steps.length}</span>
                         <Button size="sm" className="h-7" onClick={handleNext}>
                            {isLastStep ? 'Finish' : 'Next'}
                            {!isLastStep && <ArrowRight className="ml-1 h-4 w-4"/>}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};
