// src/components/ui/skills-browser.tsx
'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Layers } from "lucide-react";
import type { Skill } from "@/services/data-service";

export function SkillsBrowser({ skills }: { skills: Skill[] }) {
    const [open, setOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const router = useRouter();

    const handleSkillClick = (skillName: string) => {
        setOpen(false);
        router.push(`/skills/${encodeURIComponent(skillName)}`);
    };

    const filteredSkills = skills.filter(skill =>
        skill.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Group skills for better organization
    const skillCategories = [
        { title: "Programming & Scripting", check: (s: Skill) => s.isProgrammingLanguage },
        { title: "Platforms & Tools", check: (s: Skill) => !s.isProgrammingLanguage && s.proficiency > 0 },
        { title: "Core Strengths", check: (s: Skill) => s.proficiency === 0 },
    ];
    
    const groupedSkills = skillCategories.map(cat => ({
        ...cat,
        skills: filteredSkills.filter(cat.check)
    })).filter(cat => cat.skills.length > 0);


    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button>
                    <Layers />
                    Explore Other Skills
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:w-[400px] p-0 flex flex-col">
                <SheetHeader className="p-4 border-b shrink-0">
                    <SheetTitle>Explore Skills</SheetTitle>
                     <Input
                        placeholder="Search for a skill..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mt-2"
                    />
                </SheetHeader>
                <ScrollArea className="flex-1">
                    <div className="p-4 space-y-6">
                        {groupedSkills.length > 0 ? groupedSkills.map(category => (
                            <div key={category.title}>
                                <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">{category.title}</h3>
                                <div className="space-y-1">
                                    {category.skills.map(skill => (
                                        <Button
                                            key={skill.name}
                                            variant="ghost"
                                            className="w-full justify-start hover:bg-muted"
                                            onClick={() => handleSkillClick(skill.name)}
                                        >
                                            {skill.name}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        )) : (
                            <p className="text-center text-muted-foreground p-8">No skills found.</p>
                        )}
                    </div>
                </ScrollArea>
            </SheetContent>
        </Sheet>
    );
}
