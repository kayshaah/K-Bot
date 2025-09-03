
// src/components/sections/journey-nav.tsx
"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const navButtons = [
    { label: "Education", section: "education" },
    { label: "Professional Experience", section: "experience" },
    { label: "Skills", section: "skills" },
    { label: "Certifications", section: "certs" },
    { label: "Contact Me", section: "contact" },
];

export function JourneyNav({ activeSection, onNavClick }: { activeSection: string | null, onNavClick: (section: string) => void }) {
    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-40 transition-transform duration-500 ease-in-out",
            activeSection ? "translate-y-0" : "-translate-y-full"
        )}>
            <div className="container mx-auto px-4 py-3">
                <div className="bg-background/80 backdrop-blur-sm border rounded-xl shadow-lg p-2 flex items-center justify-between">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-muted/50 hover:text-foreground" 
                        onClick={() => onNavClick("")}
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex items-center justify-center gap-1 md:gap-2">
                        {navButtons.map((button) => (
                        <Button 
                            key={button.section}
                            variant={activeSection === button.section ? "secondary" : "ghost"}
                            size="sm" 
                            onClick={() => onNavClick(button.section)}
                            className="rounded-full h-8 px-2 md:px-4 text-xs md:text-sm hover:bg-muted/50 hover:text-foreground"
                        >
                            {button.label}
                        </Button>
                        ))}
                    </div>
                    <div className="w-8"></div>
                </div>
            </div>
        </header>
    );
}
