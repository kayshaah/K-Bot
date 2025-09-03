// src/app/hobbies/page.tsx
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Code, CookingPot, Gamepad2, Flame } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { RobotAssistant } from '@/components/sections/robot-assistant';

const hobbyFacts = [
    "Achieved Immortal rank in Valorant & Global Elite in CS.",
    <span>My LeetCode: <a href="https://leetcode.com/u/Kayshaah26/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Kayshaah26</a></span>,
    "We won the state football tournament back in 2017!",
    "Why don't scientists trust atoms? Because they make up everything!",
    "Participated in local ESL gaming tournaments for Counter-Strike.",
    "Proudly lifted the university cricket trophy twice!",
    "Why did the programmer quit his job? He didn't get arrays.",
    "What's a computer's favorite snack? Microchips!"
];

export default function HobbiesPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-white text-white relative font-body">
      {/* Back Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 md:top-6 md:left-6 z-50 h-10 w-10 text-white hover:bg-white/20 hover:text-white"
        onClick={() => router.push('/')}
      >
        <ArrowLeft className="h-5 w-5" />
      </Button>

      {/* K-Bot Assistant */}
       <RobotAssistant
        isVisible={true}
        onRobotClick={() => {}}
        activeSection={'hobbies'}
        position="top-right"
        hints={hobbyFacts}
      />


      {/* Main Content */}
      <div className="space-y-24 md:space-y-48 pb-24">
        {/* Section 1: Competitive Gaming */}
        <section className="container mx-auto px-4 pt-24 md:pt-32 text-center">
            <Gamepad2 className="h-12 md:h-16 w-12 md:w-16 mx-auto mb-4 text-red-500 animate-float" />
            <h1 className="text-3xl md:text-7xl font-bold tracking-tighter mb-4">Competitive Gaming</h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-300">
              Beyond the thrill of victory, competitive gaming hones my strategic thinking, teamwork, and decision-making under pressure. It's a digital arena where pixels and passion collide in games like Valorant and Counter-Strike.
            </p>
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Image src="/assets/fighter_jet.jpg" alt="Fighter Jet" width={600} height={800} className="rounded-lg object-cover aspect-[3/4] transform hover:scale-105 transition-transform duration-300" />
              <Image src="/assets/assassin.jpg" alt="Assassin" width={600} height={800} className="rounded-lg object-cover aspect-[3/4] mt-4 md:mt-8 transform hover:scale-105 transition-transform duration-300" />
              <Image src="/assets/tank_battle.jpg" alt="Tank Battle" width={600} height={800} className="rounded-lg object-cover aspect-[3/4] transform hover:scale-105 transition-transform duration-300" />
              <Image src="/assets/fps.jpg" alt="FPS Game" width={600} height={800} className="rounded-lg object-cover aspect-[3/4] mt-4 md:mt-8 transform hover:scale-105 transition-transform duration-300" />
            </div>
        </section>

        {/* Section 2: Coding */}
        <section className="container mx-auto px-4 text-center">
            <Code className="h-12 md:h-16 w-12 md:w-16 mx-auto mb-4 text-cyan-400 animate-float" />
            <h1 className="text-3xl md:text-7xl font-bold tracking-tighter mb-4">A Passion for Code</h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-200">
                Coding is more than a profession; it's my craft. The joy of building something from nothing, of solving complex puzzles with elegant lines of logic, is a passion that drives me every day.
            </p>
            <div className="mt-12">
                <Image src="/assets/coding.jpeg" alt="Coding Setup" width={1200} height={600} className="rounded-xl object-cover shadow-2xl shadow-cyan-500/20 transform hover:scale-105 transition-transform duration-300" />
            </div>
        </section>

        {/* Section 3: Sports */}
        <section className="container mx-auto px-4 text-center text-gray-800">
            <Flame className="h-12 md:h-16 w-12 md:w-16 mx-auto mb-4 text-green-500 animate-float" />
            <h1 className="text-3xl md:text-7xl font-bold tracking-tighter mb-4">Passion for Sports</h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-600">
              On the field or court, I thrive on the energy of competition and teamwork. Sports like cricket, soccer, badminton, and pickleball are my outlets for staying active, strategic, and connected.
            </p>
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <Image src="/assets/cricket.jpg" alt="Cricket" width={600} height={400} className="rounded-lg object-cover transform hover:scale-105 transition-transform duration-300 shadow-lg" />
              <Image src="/assets/soccer.jpg" alt="Soccer" width={600} height={400} className="rounded-lg object-cover transform hover:scale-105 transition-transform duration-300 shadow-lg" />
              <Image src="/assets/badminton.jpg" alt="Badminton" width={600} height={400} className="rounded-lg object-cover transform hover:scale-105 transition-transform duration-300 shadow-lg" />
              <Image src="/assets/pickleball.jpg" alt="Pickleball" width={600} height={400} className="rounded-lg object-cover transform hover:scale-105 transition-transform duration-300 shadow-lg" />
            </div>
        </section>

        {/* Section 4: Cooking */}
        <section className="container mx-auto px-4 text-center text-gray-800">
            <CookingPot className="h-12 md:h-16 w-12 md:w-16 mx-auto mb-4 text-orange-500 animate-float" />
            <h1 className="text-3xl md:text-7xl font-bold tracking-tighter mb-4">The Art of Cooking</h1>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-600">
                In the kitchen, I find a different kind of creativity. It's a space for experimentation, precision, and sharing joy. From complex recipes to simple comfort food, cooking is my favorite way to unwind and connect.
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                <Image src="/assets/gourmet.jpg" alt="Gourmet Dish 1" width={600} height={600} className="rounded-full object-cover aspect-square animate-float-icons" style={{animationDelay: '0s'}} />
                <Image src="/assets/chef.jpg" alt="Chef Cooking" width={600} height={600} className="rounded-full object-cover aspect-square animate-float-icons" style={{animationDelay: '2s'}} />
                <Image src="/assets/spices.jpg" alt="Spices" width={600} height={600} className="rounded-full object-cover aspect-square animate-float-icons" style={{animationDelay: '4s'}} />
            </div>
        </section>
      </div>
    </div>
  );
}
