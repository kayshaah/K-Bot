// src/app/page.tsx
'use client';
import { useState, useEffect, useRef } from "react";
import { useRouter } from 'next/navigation';
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { JourneySection } from "@/components/sections/journey";
import { JourneyNav } from "@/components/sections/journey-nav";
import { Chatbox } from "@/components/sections/chatbox";
import { RobotAssistant } from "@/components/sections/robot-assistant";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ViewerCounter } from "@/components/ui/viewer-counter";
import type { Conversation } from "@/components/sections/journey";
import { handleChatQuery } from "./actions";
import type { ChatOutput } from "@/ai/flows/chat.types";


export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [conversation, setConversation] = useState<Conversation[]>([]);
  const [showDefaultView, setShowDefaultView] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [journeyKey, setJourneyKey] = useState(0); // Key to force re-render
  const router = useRouter();
  const chatboxInputRef = useRef<HTMLInputElement>(null);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                setShowAbout(true);
            }
        });
      },
      { threshold: 0.5 }
    );
  
    const aboutSectionEl = document.getElementById('about');
    if (aboutSectionEl) {
      observer.observe(aboutSectionEl);
    }
  
    return () => {
      if (aboutSectionEl) {
        observer.unobserve(aboutSectionEl);
      }
    };
  }, []);

  const handlePromptSubmit = async (section: string, prompt: string, aiResponse?: ChatOutput) => {
    // Direct navigation for specific sections that don't need AI processing
    const directNavigations: { [key: string]: string } = {
        'hobbies': '/hobbies',
        'contact': '/contact',
    };

    if (directNavigations[section]) {
        router.push(directNavigations[section]);
        return;
    }
  
    // Handle special case for LinkedIn-like scroll
    if (section === 'linkedin') {
      setActiveSection(null);
      setShowDefaultView(false);
      setTimeout(() => {
        setShowDefaultView(true);
        setTimeout(() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }, 50);
      return;
    }

    // Handle navigation to skill page
    if (section.startsWith('skill:')) {
      const skillName = section.split(':')[1];
      router.push(`/skills/${encodeURIComponent(skillName)}`);
      return;
    }
    
    // Handle returning to home view
    if (section === "") {
        setActiveSection(null);
        setShowDefaultView(false);
        setTimeout(() => {
          setShowDefaultView(true)
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            chatboxInputRef.current?.focus();
          }, 50)
        }, 50);
        return;
    }

    // Default to AI processing for other sections
    let displayPrompt = prompt || section;
    let response = aiResponse;

    if (!response) {
      if (section === 'certs' && !prompt) displayPrompt = 'Show me your certifications.';
      if (section === 'skills' && !prompt) displayPrompt = 'What are your top skills?';
      if (section === 'experience' && !prompt) displayPrompt = 'Tell me about your work experience';
      if (section === 'education' && !prompt) displayPrompt = 'Tell me about your education';
      if (section === 'strengths' && !prompt) displayPrompt = 'What are your strengths?';
      if (section === 'weaknesses' && !prompt) displayPrompt = 'What are your weaknesses?';

      response = await handleChatQuery({ query: displayPrompt });
    }
    
    // Handle direct navigation from AI response
    if (response.action === 'navigate' && response.destination) {
        const destination = response.destination;
        if (directNavigations[destination]) {
            router.push(directNavigations[destination]);
            return;
        }
        if (destination === 'resume') {
            // Pass the original prompt to the resume page
            const url = response.response ? `/resume?q=${encodeURIComponent(response.response)}` : '/resume';
            router.push(url);
            return;
        }
         if (destination === 'linkedin') {
            setActiveSection(null);
            setShowDefaultView(false);
            setTimeout(() => {
                setShowDefaultView(true);
                setTimeout(() => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }, 50);
            return;
        }

        // Handle cases where AI wants to show a journey section
        setActiveSection(destination);
        setConversation([{ user: displayPrompt, ai: response }]);
        setShowDefaultView(false);
        setJourneyKey(prevKey => prevKey + 1);
        return;
    }

    // Default handling for other AI actions
    setConversation([{ user: displayPrompt, ai: response }]);
    setActiveSection(response.action || null);
    setShowDefaultView(false);
    setJourneyKey(prevKey => prevKey + 1); 
  };

  const handleExploreJourneyClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    setActiveSection(null);
    setConversation([]);
    setShowDefaultView(true);
    
    setTimeout(() => {
      chatboxInputRef.current?.focus();
    }, 500); 
  }

  const isDefaultViewActive = activeSection === null && showDefaultView;

  const getKbotHints = () => {
    if (showAbout) {
      return ["This is my professional summary.", "You can click the buttons to explore more or contact me."];
    }
    return [
      "I am K-Bot, your guide through this portfolio!",
      "Psst... ask me about my skills!",
      "I can tell you about my education.",
      "Want to see my resume? Just ask!",
      "Ask me where I'm from!",
      "I can connect you to my creator."
    ];
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AlertDialog open={showIntro} onOpenChange={setShowIntro}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Welcome to my Digital Sandbox!</AlertDialogTitle>
            <AlertDialogDescription>
              The project is still a work in progress and is updated thanks to constant feedbacks and upgrades. It has been inspired from a AI Assistant Interface and countless hours of work has been put on it to make it as smooth as possible. It is optimized for desktop/laptop browsing and might be bugged for mobile experience. Your feedback is invaluable! Please send any thoughts or suggestions to{' '}
              <a href="mailto:dev.kashish.shah@gmail.com" className="font-semibold text-primary hover:underline">
                dev.kashish.shah@gmail.com
              </a>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowIntro(false)}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <ViewerCounter isVisible={!showIntro && isDefaultViewActive} />

      <JourneyNav 
        activeSection={activeSection} 
        onNavClick={(section) => handlePromptSubmit(section, '')} 
      />
      <main className="flex-grow">
        <div className={cn("transition-opacity duration-300", !isDefaultViewActive ? 'opacity-0 h-0 overflow-hidden pointer-events-none' : 'opacity-100')}>
            {isDefaultViewActive && (
              <>
                <HeroSection 
                  onPromptSubmit={(section, prompt) => handlePromptSubmit(section, prompt || '')} 
                  startAnimation={!showIntro}
                  chatboxInputRef={chatboxInputRef} 
                />
                <AboutSection onPromptSubmit={handlePromptSubmit} onExploreJourneyClick={handleExploreJourneyClick} />
              </>
            )}
        </div>
        
        {activeSection && !showDefaultView && (
          <div className="animate-fade-in">
            <JourneySection 
              key={journeyKey} 
              section={activeSection}
              conversation={conversation}
            />
          </div>
        )}
      </main>

      {/* Floating Chatbox for Journey Pages */}
      <div className={cn(
        "fixed left-1/2 -translate-x-1/2 bottom-4 md:bottom-8 z-50 w-full max-w-2xl px-4",
        activeSection ? "animate-fade-in" : "hidden"
      )}>
        <Chatbox 
            onPromptSubmit={handlePromptSubmit}
            activeSection={activeSection}
            ref={chatboxInputRef}
        />
      </div>

      <RobotAssistant 
        isVisible={!showIntro && isDefaultViewActive} 
        activeSection={activeSection}
        onRobotClick={() => chatboxInputRef.current?.focus()}
        hints={getKbotHints()}
      />

    </div>
  );
}
