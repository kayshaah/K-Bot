// src/components/sections/hero.tsx
"use client";

import { useState, useEffect, RefObject } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Chatbox } from "./chatbox";
import { Award, Briefcase, Code, GraduationCap, Heart, Mail, Mic } from "lucide-react";
import Link from "next/link";

const navButtons = [
    { label: "Education", section: "education", icon: <GraduationCap /> },
    { label: "Experience", section: "experience", icon: <Briefcase /> },
    { label: "Skills", section: "skills", icon: <Code /> },
    { label: "Certifications", section: "certs", icon: <Award /> },
    { label: "Hobbies", section: "hobbies", icon: <Heart /> },
    { label: "Contact", section: "contact", icon: <Mail /> },
];

const AnimatedHeroText = ({ text, startAnimation }: { text: string; startAnimation: boolean; }) => {
    const [isAnimating, setIsAnimating] = useState(false);
  
    useEffect(() => {
        if (startAnimation) {
            const timer = setTimeout(() => setIsAnimating(true), 500);
            return () => clearTimeout(timer);
        } else {
            setIsAnimating(false);
        }
    }, [startAnimation]);
  
    if (!isAnimating) {
      return <div className="h-14 sm:h-24"></div>; // Reserve space
    }
  
    return (
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-8 md:mb-12 text-foreground/90 h-14 sm:h-24">
            <span className="animate-letter-fade-in">
                {text.split('').map((char, index) => (
                    <span key={index} style={{ animationDelay: `${index * 0.08}s` }}>
                        {char === " " ? " " : char}
                    </span>
                ))}
            </span>
        </h1>
    );
};


export function HeroSection({ onPromptSubmit, startAnimation, chatboxInputRef }: { 
  onPromptSubmit: (section: string, prompt?: string, response?: string) => void; 
  startAnimation: boolean;
  chatboxInputRef: RefObject<HTMLInputElement>;
}) {
  const [showUI, setShowUI] = useState(false);

  useEffect(() => {
    if (startAnimation) {
      const mainTimer = setTimeout(() => {
        setShowUI(true);
      }, 700); 

      return () => {
        clearTimeout(mainTimer);
      };
    } else {
      setShowUI(false);
    }
  }, [startAnimation]);


  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-background relative p-4"
    >
      <div className="container relative z-10 mx-auto px-0">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <AnimatedHeroText text="Hi, I am Kashish!" startAnimation={startAnimation} />
          
          <div 
            className={cn(
                "w-full max-w-2xl px-0 sm:px-4 transition-[opacity,transform] duration-300 ease-out",
                showUI ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: '0ms' }}
            >
             <Chatbox onPromptSubmit={onPromptSubmit} activeSection={null} ref={chatboxInputRef} />
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {navButtons.map((button, index) => (
              <Button 
                key={button.section}
                variant="outline" 
                size="sm" 
                onClick={() => onPromptSubmit(button.section, '')}
                className={cn(
                  "rounded-full transition-[opacity,transform] ease-out hover:bg-secondary",
                  "duration-200", // transition for hover
                  showUI ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{ transitionProperty: 'opacity, transform', transitionDelay: `${index * 100}ms`}}>
                {button.icon}
                {button.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
