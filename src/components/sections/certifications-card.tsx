// src/components/sections/certifications-card.tsx
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import Image from "next/image";

const certifications = [
    {
        title: "McKinsey.org Forward Program",
        issuer: "McKinsey & Company",
        date: "July 2025",
        logo: <Image src="/assets/mckinsey.jpg" alt="McKinsey & Company Logo" width={40} height={40} />,
        description: "Forward by McKinsey.org is designed to equip young professionals with essential practical skills for the future of next gen work. As a participant, I completed all three levels of the program, Foundations, Advanced, and Network, focusing on critical thinking, agile problem-solving, effective communication, and adaptability. The program emphasized real-world applications through interactive learning and global collaboration, empowering me to drive impact in dynamic and complex work environments.",
        skills: ["Leadership", "Problem-Solving", "Digital Fluency", "Strategic Thinking"]
    },
    {
        title: "SAFe 5 Certified Practitioner",
        issuer: "Scaled Agile, Inc.",
        date: "2024",
        logo: <Image src="/assets/safe.png" alt="Scaled Agile, Inc. Logo" width={40} height={40} />,
        description: "The SAFe® 5 Practitioner certification validates my ability to work in a Lean-Agile enterprise using the Scaled Agile Framework. I gained hands-on experience in applying SAFe principles at the team level, collaborating in Agile Release Trains (ARTs), breaking down features into stories, and executing Iteration and Program Increments (PIs). This certification demonstrates my readiness to contribute to high-performing Agile teams that drive continuous delivery of value at scale.",
        skills: ["Agile Methodologies", "Lean-Agile Principles", "Scrum", "Enterprise Agility"]
    }
];

export function CertificationsCard() {
    return (
        <div className="w-full max-w-4xl space-y-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground">Credentials & Certifications</h2>
                <p className="text-muted-foreground">A testament to continuous learning and professional development.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {certifications.map((cert, index) => (
                    <Card key={index} className="bg-card/50 border-border/50 flex flex-col">
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                            <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-primary/10">
                               {cert.logo}
                            </div>
                            <div>
                                <CardTitle className="text-lg leading-tight">{cert.title}</CardTitle>
                                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col">
                            <p className="text-sm text-foreground/80 leading-relaxed flex-grow">
                                {cert.description}
                            </p>
                            <div className="mt-4 pt-4 border-t border-border/30">
                                <div className="flex flex-wrap gap-2">
                                    {cert.skills.map(skill => (
                                        <Badge key={skill} variant="secondary" className="font-normal">{skill}</Badge>
                                    ))}
                                </div>
                                <p className="text-xs text-muted-foreground mt-4 font-mono">Earned: {cert.date}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
