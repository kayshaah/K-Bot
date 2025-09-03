// src/components/sections/skill-detail-card.tsx
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Briefcase, Check, CheckCircle, GraduationCap, Loader2, Trophy } from "lucide-react";
import type { Skill } from '@/services/data-service';
import { Skeleton } from "../ui/skeleton";

const MetricItem = ({ icon, label, value, valueColor }: { icon: React.ReactNode, label: string, value: string | React.ReactNode, valueColor?: string }) => (
    <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            {icon}
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className={`text-md font-semibold ${valueColor}`}>{value}</p>
        </div>
    </div>
);

const ExposureItem = ({ icon, label, isApplicable }: { icon: React.ReactNode, label: string, isApplicable: boolean }) => (
    <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            {icon}
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <div className="flex items-center gap-1.5">
                {isApplicable ? <Check className="h-5 w-5 text-primary" /> : <span className="text-muted-foreground">-</span>}
            </div>
        </div>
    </div>
);

const SkillDetailCardSkeleton = () => (
    <div className="w-full max-w-2xl mx-auto">
        <Card className="bg-card/50 border-border/50">
            <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-5 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-border/30">
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 rounded-lg" />
                        <div className="space-y-1">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-5 w-12" />
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 rounded-lg" />
                        <div className="space-y-1">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-5 w-12" />
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 rounded-lg" />
                        <div className="space-y-1">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-5 w-5" />
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 rounded-lg" />
                        <div className="space-y-1">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-5 w-5" />
                        </div>
                    </div>
                </div>
                 <div className="pt-6 border-t border-border/30 space-y-3">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-16 w-full" />
                </div>
            </CardContent>
        </Card>
    </div>
);


export function SkillDetailCard({ skill }: { skill?: Skill | null }) {
    
    if (!skill) {
        return <SkillDetailCardSkeleton />;
    }

    const confidenceLevel = "High";

    let yearsOfExperience: number;
    const specialCases = ["Python", "SQL", "Java"];
    if (specialCases.includes(skill.name)) {
        yearsOfExperience = 9;
    } else if (skill.isProgrammingLanguage) {
        yearsOfExperience = 7;
    } else {
        yearsOfExperience = 4;
    }

    const proficiencyDescription = skill.proficiency > 80 ? "Expert level proficiency." : "Advanced proficiency.";

    return (
        <div className="w-full max-w-2xl mx-auto">
            <Card className="bg-card/50 border-border/50 animate-fade-in-down">
                <CardHeader>
                    <CardTitle className="text-2xl text-foreground flex items-center gap-2 flex-wrap">
                        <CheckCircle className="h-8 w-8 text-primary shrink-0" />
                        <span>Kashish has <span className="text-primary font-semibold">Expertise</span> in <span className="text-primary font-semibold">{skill.name}</span></span>
                    </CardTitle>
                    <CardDescription className="text-md text-muted-foreground pt-1">{proficiencyDescription}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-border/30">
                        <MetricItem
                            icon={<Trophy className="h-5 w-5"/>}
                            label="Confidence Level"
                            value={confidenceLevel}
                            valueColor="text-green-500"
                        />
                         <MetricItem
                            icon={<Briefcase className="h-5 w-5"/>}
                            label="Years of Experience"
                            value={<span className="text-primary font-bold">{yearsOfExperience}</span>}
                         />
                         <ExposureItem
                            icon={<GraduationCap className="h-5 w-5" />}
                            label="Education Exposure"
                            isApplicable={skill.learnedInEducation}
                         />
                         <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                                <Briefcase className="h-5 w-5"/>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Work Exposure</p>
                                <div className="flex items-center gap-1.5">
                                    <Check className="h-5 w-5 text-primary" />
                                </div>
                            </div>
                        </div>
                    </div>
                    {skill.usageExample && (
                        <div className="pt-6 border-t border-border/30">
                             <h4 className="text-md font-semibold text-foreground mb-3 flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-primary/80" />
                                Practical Application
                             </h4>
                            <p className="text-sm text-foreground/80 leading-relaxed bg-background/50 p-4 rounded-md border border-border/20">
                                {skill.usageExample}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
