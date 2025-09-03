// src/components/sections/journey.tsx
"use client";

import { memo } from "react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { ExperienceCard } from "./experience-card";
import { SkillsCard } from "./skills-card";
import { CertificationsCard } from "./certifications-card";
import { EducationCard } from "./education-card";
import { cn } from "@/lib/utils";
import type { ChatOutput } from "@/ai/flows/chat.types";
import { User, Bot } from "lucide-react";
import { SkillDetailCard } from "./skill-detail-card";
import { StrengthsWeaknessesCard } from "./strengths-weaknesses-card";
import { getSkills } from "@/services/data-service";
import type { Skill } from "@/services/data-service";

export type Conversation = {
  user: string;
  ai: ChatOutput;
};

// Simple markdown parser for **bold** text
const parseBold = (text: string) => {
    return text.split(/(\*\*.*?\*\*)/g).map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-primary">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
};

const LetterFadeIn = ({ text }: { text: string }) => {
    return (
      <span className="animate-letter-fade-in">
        {text.split("").map((char, index) => (
          <span key={index} style={{ animationDelay: `${index * 0.03}s` }}>
            {char === " " ? " " : char}
          </span>
        ))}
      </span>
    );
};
  
const UserMessage = memo(({ content }: { content: string }) => {
    return (
        <div className="flex items-start gap-3 sm:gap-4 justify-end animate-fade-in-down">
            <div className="bg-primary text-primary-foreground p-3 sm:p-4 rounded-2xl max-w-md sm:max-w-xl">
                <p className="text-sm sm:text-base">
                    <LetterFadeIn text={content} />
                </p>
            </div>
            <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-muted-foreground/50 shrink-0">
                <AvatarFallback className="bg-transparent text-muted-foreground">
                    <User size={20} />
                </AvatarFallback>
            </Avatar>
        </div>
    );
});
UserMessage.displayName = 'UserMessage';
  
export const AIMessage = memo(({ response }: { response: ChatOutput }) => {
    
    const journeyContent: Record<string, React.ComponentType | undefined> = {
        education: EducationCard,
        experience: ExperienceCard,
        skills: SkillsCard,
        certs: CertificationsCard,
    };

    const action = response.action;
    const destination = response.destination || response.action;
    const ContentComponent = destination ? journeyContent[destination] : undefined;
    const textResponse = response.response;

    const renderContent = () => {
        if (action === 'skill_details' && response.skillDetails) {
            return <SkillDetailCard skill={response.skillDetails} />;
        }
        if (action === 'strengths') {
            return <StrengthsWeaknessesCard type="strengths" />;
        }
        if (action === 'weaknesses') {
            return <StrengthsWeaknessesCard type="weaknesses" />;
        }
        if (ContentComponent) {
            return <ContentComponent />;
        }
        if (textResponse) {
            return (
                <p className="text-sm sm:text-base leading-relaxed">
                    {parseBold(textResponse)}
                </p>
            );
        }
        return null;
    }

    return (
        <div className="flex items-start gap-3 sm:gap-4 animate-fade-in-down">
            <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-primary/50 shrink-0">
                <AvatarFallback className="bg-transparent text-primary">
                    <Bot size={20} />
                </AvatarFallback>
            </Avatar>
            <div className={cn(
              "bg-muted rounded-2xl", 
              textResponse ? "p-3 sm:p-4 max-w-md sm:max-w-xl" : "p-2 sm:p-4 max-w-4xl"
            )}>
                 {renderContent()}
            </div>
        </div>
    );
});
AIMessage.displayName = 'AIMessage';

const defaultPrompts: Record<string, string> = {
    education: "Tell me about your education.",
    experience: "Where have you worked?",
    skills: "What are your top skills?",
    certs: "Show me your certifications.",
    strengths: "What are your strengths?",
    weaknesses: "What are your weaknesses?",
};

export function JourneySection({ 
    section, 
    conversation
}: { 
    section: string;
    conversation: Conversation[];
}) {
    
    const displayPrompt = conversation[0]?.user || (defaultPrompts[section] || '');
    const aiResponse = conversation[0]?.ai;
    
    return (
        <section className="container mx-auto px-4 py-12 pt-24 flex-grow">
            <div className="space-y-8 pb-32 sm:pb-48">
                {displayPrompt && (
                    <UserMessage content={displayPrompt} />
                )}
                <div className="pt-8">
                     {aiResponse && <AIMessage response={aiResponse} />}
                </div>
            </div>
        </section>
    );
}
