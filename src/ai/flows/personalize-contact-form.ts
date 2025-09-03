// src/ai/flows/personalize-contact-form.ts
'use server';

/**
 * @fileOverview A flow to personalize the contact form greeting.
 *
 * - personalizeContactForm - A function that personalizes the contact form greeting.
 * - PersonalizeContactFormInput - The input type for the personalizeContactForm function.
 * - PersonalizeContactFormOutput - The return type for the personalizeContactForm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeContactFormInputSchema = z.object({
  location: z
    .string()
    .optional()
    .describe('The location of the website visitor.'),
  browsingHistory: z
    .string()
    .optional()
    .describe('The browsing history of the website visitor.'),
});
export type PersonalizeContactFormInput = z.infer<
  typeof PersonalizeContactFormInputSchema
>;

const PersonalizeContactFormOutputSchema = z.object({
  greeting: z
    .string()
    .describe('A personalized greeting for the contact form.'),
});
export type PersonalizeContactFormOutput = z.infer<
  typeof PersonalizeContactFormOutputSchema
>;

export async function personalizeContactForm(
  input: PersonalizeContactFormInput
): Promise<PersonalizeContactFormOutput> {
  return personalizeContactFormFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeContactFormPrompt',
  input: {schema: PersonalizeContactFormInputSchema},
  output: {schema: PersonalizeContactFormOutputSchema},
  prompt: `You are an AI assistant specializing in creating personalized greetings for a contact form on a personal website.

  Based on the visitor's location and browsing history, create a short and welcoming greeting to encourage them to engage with the website owner.

  Location: {{location}}
  Browsing History: {{browsingHistory}}

  Greeting:`,
});

const personalizeContactFormFlow = ai.defineFlow(
  {
    name: 'personalizeContactFormFlow',
    inputSchema: PersonalizeContactFormInputSchema,
    outputSchema: PersonalizeContactFormOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
