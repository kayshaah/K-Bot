// src/app/skills/[skillName]/page.tsx
'use server';

import { findSkillByName, getSkills } from '@/services/data-service';
import { notFound } from 'next/navigation';
import SkillPageClient from './skill-page-client';

export default async function SkillPage({ params }: { params: { skillName: string } }) {
  const skillName = decodeURIComponent(params.skillName);
  const skill = await findSkillByName(skillName);
  const allSkills = await getSkills();

  if (!skill) {
    notFound();
  }

  return <SkillPageClient skill={skill} allSkills={allSkills} />;
}
