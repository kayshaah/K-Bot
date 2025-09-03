
/**
 * @fileOverview Types and schemas for the conversational chat flow.
 *
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 * - ChatInputSchema - The Zod schema for the chat input.
 * - ChatOutputSchema - The Zod schema for the chat output.
 */

import {z} from 'genkit';
import type { Skill } from '@/services/data-service';

export const ChatInputSchema = z.object({
  query: z.string().describe('The user query from the chatbox.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.object({
  action: z
    .enum(['navigate', 'answer', 'resume', 'skill_details', 'unknown', 'strengths', 'weaknesses', 'skills', 'linkedin'])
    .describe('The action the UI should take.'),
  destination: z
    .string()
    .optional()
    .describe(
      "The destination for the navigation action (e.g., 'education', 'experience')."
    ),
  response: z
    .string()
    .optional()
    .describe('The text response for the answer action.'),
  skillDetails: z.custom<Skill>().optional().describe("The raw, detailed skill object from the data source.")
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;
