// src/components/sections/education-card.tsx
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from '../ui/button';
import { ChevronDown, ChevronUp, Cpu, Lightbulb } from "lucide-react";
import Image from 'next/image';

const education = [
    {
        id: "masters",
        degree: "Master of Science in Applied Artificial Intelligence",
        university: "Stevens Institute of Technology",
        location: "Hoboken, NJ",
        date: "Expected 2027",
        logo: <Image src="/assets/stevens.png" alt="Stevens Institute of Technology Logo" width={48} height={48} />,
        description: "A comprehensive graduate program focused on the practical application of AI and machine learning to solve complex, real-world problems. The curriculum bridges theoretical foundations with hands-on technical skills.",
        courses: ["Data Modelling", "Data Acquisition & Processing", "Applied Machine Learning", "Programming in Python & R", "Stochastic Process For AI"],
        projects: []
    },
    {
        id: "bachelors",
        degree: "Bachelors of Technology in Computer Engineering",
        university: "NMIMS Mukesh Patel School of Technology Management & Engineering",
        location: "Mumbai, India",
        date: "2017 - 2021",
        logo: <Image src="/assets/nmims.png" alt="NMIMS Logo" width={48} height={48} />,
        description: "A rigorous undergraduate program providing a strong foundation in computer science fundamentals, software development, and engineering principles.",
        courses: ["Data Structures", "Design & Analysis of Algorithms", "Software Engineering", "Artificial Intelligence", "Machine Learning & Algorithms", "Data Warehousing & Mining", "Theoretical Computer Science", "Principles of Operating Systems", "Database Management System", "Computer Architecture", "Computer Networks", "Image Processing", "Computer Organization", "Research"],
        projects: [
            {
                id: "vyaakhya",
                name: "Vyaakhya: Real-time Speech to Sign Language Tool",
                description: "An innovative final year project designed to bridge communication gaps for the hearing-impaired. The application captures live speech, processes it, and translates it into corresponding Indian Sign Language gestures displayed by an animated avatar in real-time.",
                tech: ["Flutter", "NLP", "Blender", "Python"],
                icon: <Cpu className="h-5 w-5 mr-2 text-primary" />
            },
            {
                id: "parkeazy",
                name: "ParkEazy",
                description: "An Android app for reserving parking spaces at public venues, featuring number plate recognition with OCR to alert drivers when their vehicle is blocked.",
                tech: ["Java", "Android Studio", "OCR", "Image Processing", "Firebase", "OneSignal", "XML"],
                icon: <Lightbulb className="h-5 w-5 mr-2 text-primary" />
            }
        ]
    }
];

const ProjectsSection = ({ projects, expanded, onToggle, id }: { projects: any[], expanded: boolean, onToggle: (id: string) => void, id: string }) => {
    if (!projects || projects.length === 0) return null;

    return (
        <>
            <div className="w-full px-6 pb-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => onToggle(id)} className="w-full hover:bg-primary/10 hover:text-primary">
                    {expanded ? 'Hide Projects' : 'View Projects'}
                    {expanded ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
                </Button>
            </div>
            {expanded && (
                <div className="w-full border-t border-border/30 p-6 animate-fade-in-down space-y-6">
                    {projects.map((project, index) => (
                        <div key={project.id} className={index > 0 ? "pt-6 border-t border-border/20" : ""}>
                            <div className="flex items-center mb-3">
                                {project.icon}
                                <h4 className="font-bold text-md text-foreground">{project.name}</h4>
                            </div>
                            <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech: string) => (
                                    <Badge key={tech} variant="default" className="font-normal bg-primary/20 text-primary border-primary/30">{tech}</Badge>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}

export function EducationCard() {
    const [expandedSection, setExpandedSection] = useState<string | null>(null);

    const toggleProjects = (id: string) => {
        setExpandedSection(expandedSection === id ? null : id);
    };

    return (
        <div className="w-full max-w-4xl space-y-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground">Academic Journey</h2>
                <p className="text-muted-foreground">Foundations of my technical and analytical expertise.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {education.map((edu) => (
                    <Card key={edu.id} className="bg-card/50 border-border/50 flex flex-col transition-all duration-300">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                                   {edu.logo}
                                </div>
                                <div>
                                    <CardTitle className="text-lg leading-tight">{edu.degree}</CardTitle>
                                    <p className="text-sm text-muted-foreground">{edu.university} &bull; {edu.location}</p>
                                    <p className="text-xs text-muted-foreground mt-1 font-mono">{edu.date}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col space-y-4">
                            <p className="text-sm text-foreground/80 leading-relaxed flex-grow">
                                {edu.description}
                            </p>
                            <div className="space-y-3">
                                <h4 className="font-semibold text-sm text-foreground">Core Curriculum</h4>
                                <div className="flex flex-wrap gap-2">
                                    {edu.courses.map(course => (
                                        <Badge key={course} variant="secondary" className="font-normal">{course}</Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex-col items-start p-0">
                           <ProjectsSection projects={edu.projects} expanded={expandedSection === edu.id} onToggle={toggleProjects} id={edu.id} />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
