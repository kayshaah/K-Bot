
/**
 * @fileOverview Types and schemas for the resume analysis flow.
 *
 * - AnalyzeResumeInput - The input type for the analyzeResume function.
 * - AnalyzeResumeOutput - The return type for the analyzeResume function.
 * - AnalyzeResumeInputSchema - The Zod schema for the resume analysis input.
 * - AnalyzeResumeOutputSchema - The Zod schema for the resume analysis output.
 */

import {z} from 'genkit';

export const AnalyzeResumeInputSchema = z.object({
  query: z.string().describe('The question asked by the user about the resume.'),
});
export type AnalyzeResumeInput = z.infer<typeof AnalyzeResumeInputSchema>;

export const AnalyzeResumeOutputSchema = z.object({
  answer: z
    .string()
    .describe('A concise and helpful answer to the user\'s question based on the resume content.'),
});
export type AnalyzeResumeOutput = z.infer<typeof AnalyzeResumeOutputSchema>;
