// src/components/sections/skills-card.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";

const skillCategories = [
    {
        title: "Programming & Scripting",
        skills: [
            { name: "Python", proficiency: 90 },
            { name: "SQL", proficiency: 95 },
            { name: "PySpark", proficiency: 90 },
            { name: "Java", proficiency: 85 },
            { name: "C++", proficiency: 85 },
            { name: "SPARQL", proficiency: 80 },
            { name: "Jinja2", proficiency: 95 },
            { name: "Pandas", proficiency: 90 },
            { name: "JSON", proficiency: 95 },
            { name: "YAML", proficiency: 90 },
        ]
    },
    {
        title: "Cloud & Big Data",
        skills: [
            { name: "AWS", proficiency: 85 },
            { name: "Microsoft Azure", proficiency: 80 },
            { name: "Data Lake", proficiency: 90 },
            { name: "Hadoop", proficiency: 80 },
            { name: "Big Data", proficiency: 90 },
        ]
    },
    {
        title: "Data Tools & Platforms",
        skills: [
            { name: "Databricks", proficiency: 95 },
            { name: "GitLab", proficiency: 95 },
            { name: "MarkLogic", proficiency: 85 },
            { name: "Confluence", proficiency: 100 },
            { name: "JIRA", proficiency: 100 },
        ]
    },
    {
        title: "DevOps & CI/CD",
        skills: [
            { name: "GitLab", proficiency: 88 },
            { name: "GitHub Actions", proficiency: 90 },
            { name: "CI/CD", proficiency: 90 },
        ]
    },
    {
        title: "Orchestration & Workflow",
        skills: [
            { name: "Apache Airflow", proficiency: 90 },
            { name: "Azure Data Factory", proficiency: 90 },
            { name: "Databricks Workflow", proficiency: 95 },
        ]
    },
    {
        title: "Testing & Automation",
        skills: [
            { name: "Unit Testing", proficiency: 95 },
            { name: "Pytest", proficiency: 90 },
        ]
    },
    {
        title: "AI/ML Exposure",
        skills: [
            { name: "LLMs", proficiency: 90 },
            { name: "Generative AI", proficiency: 95 },
            { name: "Python-based NLP workflows", proficiency: 95 },
            { name: "Prompt Engineering", proficiency: 95 },
        ]
    }
];

export function SkillsCard() {
    return (
        <div className="w-full max-w-4xl space-y-6 sm:space-y-8">
             <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Technical Proficiency</h2>
                <p className="text-muted-foreground mt-1 text-sm sm:text-base">A snapshot of my technical skills and expertise.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:gap-8">
                {skillCategories.map((category) => (
                    <Card key={category.title} className="bg-card/50 border-border/50">
                        <CardHeader>
                            <CardTitle className="text-lg sm:text-xl text-primary">{category.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            {category.skills.map((skill) => (
                                <div key={skill.name} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium text-foreground/90">{skill.name}</span>
                                        <span className="text-muted-foreground">{skill.proficiency}%</span>
                                    </div>
                                    <Progress value={skill.proficiency || 0} />
                                </div>
                            ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
