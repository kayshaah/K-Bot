// src/components/sections/skill-card.tsx
'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Briefcase, CheckCircle, GraduationCap, ShieldCheck, ArrowLeft, Home } from "lucide-react";
import type { Skill } from '@/services/data-service';
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { SkillsBrowser } from "../ui/skills-browser";
import { useRouter } from "next/navigation";
import Link from "next/link";

const ExposureDetail = ({ icon, title, content, isApplicable }: { icon: React.ReactNode, title: string, content: string | null, isApplicable: boolean }) => {
    if (!isApplicable) return null;

    return (
        <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary mt-1">
                {icon}
            </div>
            <div>
                <h4 className="font-semibold text-foreground">{title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
            </div>
        </div>
    );
};

export function SkillDetailCard({ skill, allSkills }: { skill: Skill, allSkills: Skill[] }) {
    const confidenceLevel = "High";
    const router = useRouter();

    const goBack = () => {
        if (window.history.length > 1) {
          router.back();
        } else {
          router.push('/');
        }
    };

    const hasProficiency = skill.proficiency > 0;

    return (
        <div className="w-full max-w-2xl mx-auto">
            <Card className="bg-card/80 border-border/50 backdrop-blur-lg shadow-2xl shadow-primary/10 animate-fade-in-down">
                <CardHeader className="text-center items-center pt-8 pb-4">
                    <CardTitle className="text-4xl font-bold tracking-tight text-foreground">
                        {skill.name}
                    </CardTitle>
                    <CardDescription className="text-md text-muted-foreground pt-1">
                        An overview of my proficiency and experience.
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-8">
                    {hasProficiency ? (
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-lg bg-muted/50 p-6 border">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Proficiency</label>
                                <div className="flex items-center gap-3 mt-2">
                                    <Progress value={skill.proficiency} className="h-3" />
                                    <span className="font-semibold text-primary">{skill.proficiency}%</span>
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Confidence Level</label>
                                <div className="flex items-center gap-2 mt-2">
                                    <ShieldCheck className="h-6 w-6 text-green-500" />
                                    <span className="font-semibold text-foreground">{confidenceLevel}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="pt-4 border-t">
                            <h4 className="font-semibold text-foreground mb-2">My Approach</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">{skill.usageExample}</p>
                        </div>
                    )}

                    {/* Exposure Section */}
                    <div className="space-y-6">
                        <ExposureDetail
                            icon={<Briefcase size={20} />}
                            title="Work Exposure"
                            content={skill.usageExample}
                            isApplicable={skill.usedInWork}
                        />
                        <ExposureDetail
                            icon={<GraduationCap size={20} />}
                            title="Education Exposure"
                            content={`A foundational skill acquired during my ${skill.degreeLevel} of ${skill.degreeName}.`}
                            isApplicable={skill.learnedInEducation}
                        />
                        <ExposureDetail
                            icon={<CheckCircle size={20} />}
                            title="Certification Exposure"
                            content={`Validated through the ${skill.certificationName} certification.`}
                            isApplicable={!!skill.certificationName}
                        />
                    </div>
                </CardContent>
                <CardFooter className="p-4 bg-muted/30 flex justify-between items-center gap-2">
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={goBack} className="hover:bg-muted hover:text-foreground">
                            <ArrowLeft />
                            Go Back
                        </Button>
                        <Button variant="outline" asChild className="hover:bg-muted hover:text-foreground">
                            <Link href="/">
                                <Home />
                                Home
                            </Link>
                        </Button>
                    </div>
                    <SkillsBrowser skills={allSkills} />
                </CardFooter>
            </Card>
        </div>
    );
}
