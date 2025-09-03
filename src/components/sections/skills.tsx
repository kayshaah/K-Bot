// src/components/sections/skills.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// THIS FILE IS DEPRECATED as of the new SkillsCard component.
// It is kept for reference but is no longer used in the main journey.

export function SkillsSection() {
  return (
    <section id="skills" className="min-h-screen container mx-auto px-4 py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Programming Skills</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="secondary">PySpark</Badge>
            <Badge variant="secondary">SQL</Badge>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
