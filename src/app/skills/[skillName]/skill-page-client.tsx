'use client';

import { SkillDetailCard } from '@/components/sections/skill-card';
import { BackButton } from '@/components/ui/back-button';
import { RobotAssistant } from '@/components/sections/robot-assistant';
import Link from 'next/link';
import type { Skill } from '@/services/data-service';

const skillPageHints = [
    <span>My LeetCode: <a href="https://leetcode.com/u/Kayshaah26/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Kayshaah26</a></span>,
    "Fun Fact: Python is named after the British comedy group Monty Python, not the snake!",
    "There's much more to explore. Why not check out my work experience or certifications next?",
    <span>Want to go back to the start? <Link href="/" className="text-primary hover:underline">Click here!</Link></span>,
    <span>See my professional profile on <Link href="/#about" className="text-primary hover:underline">LinkedIn</Link>.</span>,
    <span>Need the full picture? <Link href="/resume" className="text-primary hover:underline">View my resume</Link>.</span>,
    "SQL stands for Structured Query Language, but some old-timers still pronounce it 'sequel'.",
    "Did you know AWS owns about a third of the cloud computing market?"
];

export default function SkillPageClient({ skill, allSkills }: { skill: Skill, allSkills: Skill[] }) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex items-center justify-center p-4 font-body relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-grid-pattern" 
        style={{
          backgroundSize: '40px 40px',
          backgroundImage: 'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black 70%, transparent 100%)'
        }}
      />
      
      <div className="absolute top-6 left-6 z-20 flex gap-2">
        <BackButton href="/" />
      </div>

      <RobotAssistant 
        isVisible={true}
        activeSection={'skills'}
        onRobotClick={() => {}}
        hints={skillPageHints}
        position="top-right"
      />

      <div className="relative z-10 w-full">
        <SkillDetailCard skill={skill} allSkills={allSkills} />
      </div>
    </div>
  );
}
