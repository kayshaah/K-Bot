// src/components/sections/strengths-weaknesses-card.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { BadgeCheck, BrainCircuit, Users, BookOpen, ThumbsUp, TrendingUp } from "lucide-react";

const contentData = {
    strengths: {
        title: "Core Strengths",
        description: "A look at my key professional attributes.",
        icon: <BadgeCheck className="h-8 w-8 text-primary" />,
        points: [
            {
                title: "Strong Technical Foundation with AI & Data Engineering",
                text: "I bring a solid mix of skills in AI/ML, software engineering, and data engineering. I've built and deployed end-to-end solutions—from semantic data architectures in Databricks to generative AI-powered automation pipelines. This has helped me adapt to various technical challenges and deliver scalable solutions.",
                icon: <BrainCircuit className="h-5 w-5 text-primary/80" />
            },
            {
                title: "Initiative and Self-Learning",
                text: "I’m naturally curious and driven to learn beyond my formal roles. I recently created an AI portfolio site inspired by ChatGPT, where I showcased real-world projects that combine large language models, automation, and data workflows. It reflects my passion for applying new technology creatively and meaningfully.",
                icon: <BookOpen className="h-5 w-5 text-primary/80" />
            },
            {
                title: "Communication & Stakeholder Collaboration",
                text: "I’ve worked closely with diverse teams—including legal, IT, and operations—to deliver AI solutions that meet business goals. I prioritize clear communication and active listening, which helps me gather requirements effectively and manage expectations across different stakeholder groups.",
                icon: <Users className="h-5 w-5 text-primary/80" />
            },
            {
                title: "Structured Problem Solving",
                text: "Through the McKinsey Forward program and my experience at ZS, I’ve developed a strategic, structured approach to solving problems. I enjoy breaking down complex issues into actionable components and driving solutions that create real impact.",
                icon: <ThumbsUp className="h-5 w-5 text-primary/80" />
            }
        ]
    },
    weaknesses: {
        title: "Areas for Growth",
        description: "My commitment to continuous improvement.",
        icon: <TrendingUp className="h-8 w-8 text-primary" />,
        points: [
            {
                title: "Delegating in Small Teams",
                text: "I’ve often been in situations where I led or owned a major part of the technical work, which sometimes made it hard for me to delegate effectively. I'm now learning to trust the process more, involve others early, and share responsibilities to build stronger team outcomes.",
                icon: <Users className="h-5 w-5 text-primary/80" />
            },
            {
                title: "Frontend System Design",
                text: "While I’ve recently learned React, TypeScript, Tailwind, and other frontend technologies, I still feel I’m catching up in terms of larger UI architecture or design systems. However, I’m actively building projects that give me more experience in this area and am confident in my growth trajectory.",
                icon: <BrainCircuit className="h-5 w-5 text-primary/80" />
            }
        ]
    }
};

export function StrengthsWeaknessesCard({ type }: { type: 'strengths' | 'weaknesses' }) {
    const data = contentData[type];

    return (
        <div className="w-full max-w-3xl">
            <Card className="bg-card/50 border-border/50">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                           {data.icon}
                        </div>
                        <div>
                            <CardTitle className="text-2xl">{data.title}</CardTitle>
                            <CardDescription>{data.description}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 pt-4">
                    {data.points.map((point, index) => (
                        <div key={index} className="pt-6 border-t border-border/20 first:border-t-0 first:pt-0">
                            <h4 className="text-md font-semibold text-foreground mb-3 flex items-center gap-2">
                                {point.icon}
                                {point.title}
                             </h4>
                            <p className="text-sm text-foreground/80 leading-relaxed bg-background/50 p-4 rounded-md border border-border/20">
                                {point.text}
                            </p>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
