// src/components/sections/experience-card.tsx
import { Briefcase, Building, Cpu, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import Image from "next/image";

const projects = [
    {
        title: "Semantic Layer Creation for Pharma Analytics",
        client: "Fortune 500 Global Pharma Leader",
        date: "June 2022 - July 2025",
        icon: <Building className="h-6 w-6 text-primary" />,
        description: [
            "Pioneered the design and deployment of robust semantic data layers using Databricks and SQL, establishing a single source of truth that provided unified access to high-quality pharmaceutical datasets and slashed time-to-insight by 65%.",
            "Engineered highly scalable ETL workflows and materialized views, which significantly streamlined data availability for advanced analytics and modeling teams.",
            "Consistently delivered over six core modules—including ETL pipelines, materialized views, and semantic tables—within agile two-week sprint cycles, hitting all project milestones.",
            "Guaranteed 100% uptime during critical data migrations by implementing intelligent orchestration and rigorous testing strategies within AWS-hosted environments.",
            "Led a cross-functional team of three to architect and deliver a scalable data architecture, successfully supporting analytics for over 100 downstream users.",
            "Acted as the primary point of contact for multiple client stakeholders across business units, adeptly gathering requirements, finalizing schemas, and validating deliverables to ensure alignment with business objectives."
        ],
        technologies: ["GenAI", "PySpark", "SQL", "AWS", "Databricks", "SPARQL", "MarkLogic", "Unity Catalog", "Apache Airflow", "Databricks Orchestration", "Pandas", "JSON", "YAML", "Data Lake", "Unit Testing", "GitLab"]
    },
    {
        title: "GenAI-Based Contract Summarization",
        client: "Fortune 10 Pharma Distribution Leader",
        date: "Feb 2025 - June 2025",
        icon: <FileText className="h-6 w-6 text-primary" />,
        description: [
            "Architected and implemented innovative GenAI-powered contract summarization pipelines that transformed lengthy 30+ page legal documents into concise 2-page briefs, dramatically improving review turnaround time and reducing manual effort by 25%.",
            "Designed and deployed a sophisticated LLM-based summarization engine using Python workflows, seamlessly integrated with Azure Blob Storage, Salesforce (SFDC), SharePoint, and Jinja2 templating. This created an end-to-end document intelligence automation system that achieved over 95% consistency in output across diverse document types.",
            "Skillfully managed three distinct stakeholder groups—legal, IT, and operations—by expertly balancing project scope, maintaining sprint velocity, and mitigating risks to ensure on-track delivery through weekly demo checkpoints."
        ],
        technologies: ["Microsoft Azure", "SFDC", "Azure Data Factory", "Jinja2", "Python", "GenAI", "Prompt Engineering", "Cloud", "OneDrive Integration", "Databricks", "Microsoft Word"]
    },
    {
        title: "Smart Product Surveillance Modernization",
        client: "Fortune 500 Global Pharma Leader",
        date: "Aug 2021 - May 2022",
        icon: <Cpu className="h-6 w-6 text-primary" />,
        description: [
            "Revitalized a traditional pharmacovigilance codebase by strategically migrating it to Pandas and PySpark, resulting in superior performance, enhanced optimization, and a 60% reduction in data processing run times.",
            "Delivered comprehensive technical demonstrations and created detailed documentation to facilitate knowledge transfer and ensure seamless adoption of the modernized system by client teams."
        ],
        technologies: ["Databricks", "PySpark", "Pandas", "Databricks Orchestration", "GitLab", "SQL"]
    }
];

export function ExperienceCard() {
    return (
        <div className="w-full max-w-3xl space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-lg shadow-md">
                    <Image src="/assets/zsa.jpg" alt="ZS Associates Logo" width={40} height={40} className="h-10 w-10" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-foreground">ZS Associates</h2>
                    <p className="text-muted-foreground">Associate Consultant | 2021 - 2025</p>
                </div>
            </div>
            <p className="text-foreground/80 leading-relaxed">
                At ZS, a global professional services firm, I specialized in leveraging data and AI to solve complex business challenges for leading companies in the pharmaceutical and healthcare industries.
            </p>

            <div className="space-y-4 pt-4">
                {projects.map((project, index) => (
                    <Card key={index} className="bg-card/50 border-border/50">
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-3">
                            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10">
                               {project.icon}
                            </div>
                            <div>
                                <CardTitle className="text-lg">{project.title}</CardTitle>
                                <CardDescription className="text-sm text-muted-foreground">{project.client} | {project.date}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 list-disc pl-5 text-sm text-foreground/80 leading-relaxed">
                                {project.description.map((point, i) => <li key={i}>{point}</li>)}
                            </ul>
                            <div className="mt-4 pt-4 border-t border-border/30">
                                <h4 className="font-semibold text-xs text-muted-foreground mb-2">TECHNOLOGIES USED</h4>
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map(tech => (
                                        <Badge key={tech} variant="secondary" className="font-normal">{tech}</Badge>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
