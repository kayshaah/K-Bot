// src/ai/flows/analyze-user-feedback.ts
'use server';

/**
 * @fileOverview A user feedback analysis AI agent.
 *
 * - analyzeUserFeedback - A function that handles the user feedback analysis process.
 * - AnalyzeUserFeedbackInput - The input type for the analyzeUserFeedback function.
 * - AnalyzeUserFeedbackOutput - The return type for the analyzeUserFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserFeedbackInputSchema = z.object({
  feedbackText: z
    .string()
    .describe('The text of the feedback submitted by the user.'),
});
export type AnalyzeUserFeedbackInput = z.infer<typeof AnalyzeUserFeedbackInputSchema>;

const AnalyzeUserFeedbackOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the user feedback, highlighting key areas of interest or concern.'
    ),
  keyTopics: z
    .array(z.string())
    .describe(
      'A list of key topics or themes identified in the user feedback. Each topic should be a short phrase.'
    ),
  sentiment: z
    .string()
    .describe(
      'The overall sentiment of the user feedback (e.g., positive, negative, neutral).'
    ),
});
export type AnalyzeUserFeedbackOutput = z.infer<typeof AnalyzeUserFeedbackOutputSchema>;

export async function analyzeUserFeedback(input: AnalyzeUserFeedbackInput): Promise<AnalyzeUserFeedbackOutput> {
  return analyzeUserFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserFeedbackPrompt',
  input: {schema: AnalyzeUserFeedbackInputSchema},
  output: {schema: AnalyzeUserFeedbackOutputSchema},
  prompt: `You are an AI assistant tasked with analyzing user feedback from a website contact form.
  Your goal is to provide a concise summary of the feedback, identify key topics, and determine the overall sentiment.

  Analyze the following user feedback:

  Feedback: {{{feedbackText}}}

  Summary:
  Key Topics:
  Sentiment:`, // Ensure the LLM returns output according to the schema
});

const analyzeUserFeedbackFlow = ai.defineFlow(
  {
    name: 'analyzeUserFeedbackFlow',
    inputSchema: AnalyzeUserFeedbackInputSchema,
    outputSchema: AnalyzeUserFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
