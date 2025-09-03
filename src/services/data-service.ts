
/**
 * @fileOverview A mock data service to simulate a backend.
 * This service reads data from local JSON files. In a production environment,
 * these functions would be replaced with actual database calls to a service like
 * Firestore, a SQL database, or another backend API.
 */
'use server';

import fs from 'fs/promises';
import path from 'path';

// Define types for our data structures
export interface Skill {
  name: string;
  proficiency: number;
  isProgrammingLanguage: boolean;
  learnedInEducation: boolean;
  usedInWork: boolean;
  usageExample: string;
  degreeLevel?: string;
  degreeName?: string;
  certificationName?: string;
}

// Helper function to read and parse a JSON file from the data directory
async function readDataFile<T>(filename: string): Promise<T> {
  const filePath = path.join(process.cwd(), 'src', 'data', filename);
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  } catch (error) {
    console.error(`Error reading or parsing ${filename}:`, error);
    // Return a default value or throw the error depending on desired behavior
    // For this mock service, we'll throw to make it clear if data is missing.
    throw new Error(`Could not load data for ${filename}`);
  }
}

/**
 * Retrieves the list of all skills.
 * @returns {Promise<Skill[]>} A promise that resolves to an array of skills.
 */
export async function getSkills(): Promise<Skill[]> {
  return readDataFile<Skill[]>('skills.json');
}

/**
 * Finds a specific skill by name, performing a case-insensitive search.
 * @param skillName The name of the skill to find.
 * @returns {Promise<Skill | undefined>} A promise that resolves to the skill object or undefined if not found.
 */
export async function findSkillByName(skillName: string): Promise<Skill | undefined> {
    const skills = await getSkills();
    const lowerCaseSkillName = skillName.toLowerCase().trim();
    return skills.find(skill => skill.name.toLowerCase().trim() === lowerCaseSkillName);
}
