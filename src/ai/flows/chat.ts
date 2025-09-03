
'use server';
/**
 * @fileOverview A conversational chat flow for the personal website.
 *
 * - chat - A function that handles a user's chat query.
 */

import {ai} from '@/ai/genkit';
import {
  ChatInput,
  ChatInputSchema,
  ChatOutput,
  ChatOutputSchema,
} from './chat.types';
import { findSkillByName, Skill } from '@/services/data-service';
import { z } from 'zod';

const highPriorityResumeQueries = [
    // Tell me about yourself
    "tell me about kashish",
    "tell me about yourself",
    "who are you?",
    "who is kashish?",
    // Elevator pitch (can be interpreted broadly)
    // "give me a quick elevator pitch",
    // "why is kashish a strong fit for a role",
    // Projects
    "tell me about your contract summarization project",
    "what was your role in semantic layer creation",
    "what about the product surveillance platform",
    // Direct resume requests
    "resume",
    "take me to his resume",
    "where is his resume"
];

// Function to check if a query is a close match to one of the high-priority questions
function isResumeQuery(query: string): boolean {
    const normalizedQuery = query.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    return highPriorityResumeQueries.some(term => {
        // Use a simple `includes` for broader matching
        if (normalizedQuery.includes(term.replace(/<.*?>/g, '').trim())) {
             return true;
        }
        // A simple word-based similarity might be useful
        const queryWords = new Set(normalizedQuery.split(' '));
        const termWords = new Set(term.split(' '));
        const intersection = new Set([...queryWords].filter(x => termWords.has(x)));
        return intersection.size / termWords.size > 0.8; // e.g., >80% word match
    });
}


const getSkillDetailsTool = ai.defineTool(
  {
    name: 'getSkillDetails',
    description: 'Get detailed information about a specific skill from the resume, including proficiency and usage examples. Use this for any queries asking about specific skills like "Python", "SQL", "AWS".',
    inputSchema: z.object({
      skillName: z.string().describe("The name of the skill to look up, e.g., 'Python', 'SQL', 'AWS'."),
    }),
    outputSchema: z.custom<Skill>(),
  },
  async ({ skillName }) => {
    console.log(`[Tool] Looking up skill: ${skillName}`);
    const skill = await findSkillByName(skillName);
    if (!skill) {
      throw new Error(`Skill "${skillName}" not found.`);
    }
    console.log(`[Tool] Found skill:`, skill);
    return skill;
  }
);

const navigateToTool = ai.defineTool(
    {
        name: 'navigateTo',
        description: 'Use this tool to navigate to a specific section of the website when the user asks for it. For example, if they ask to "see your education" or "contact me".',
        inputSchema: z.object({
            destination: z.enum(['education', 'experience', 'skills', 'certs', 'hobbies', 'contact', 'resume', 'strengths', 'weaknesses', 'linkedin']).describe("The section of the website to navigate to."),
        }),
        outputSchema: z.object({
            destination: z.string(),
        }),
    },
    async ({ destination }) => {
        return { destination };
    }
);


const prompt = ai.definePrompt({
  name: 'chatPrompt',
  input: {schema: z.object({ query: z.string(), personalInfo: z.string() })},
  output: {schema: ChatOutputSchema},
  tools: [getSkillDetailsTool, navigateToTool],
  prompt: `You are an AI assistant for Kashish Shah's personal website. Your job is to understand user queries and respond with the correct action or information.

**Decision Logic:**

1.  **Analyze User Query:** "{{{query}}}"
    
2.  **Check for Role Fitness Query**: Does the query ask about Kashish's fitness for a specific tech role (e.g., "Is he a good fit for an AI Engineer," "why should we hire him as a data scientist," "give me an elevator pitch for a tech consultant role")?
    *   **YES**: Set 'action' to 'answer' and 'response' to: "Kashish combines hands-on experience in AI solutions engineering with strong foundations in data engineering and backend development. At ZS Associates, he built GenAI-powered automation for contract summarization, cutting review time by 60%, and developed scalable semantic layers for global pharma data analytics. His technical stack spans Python, SQL, PySpark, Databricks, and cloud platforms, alongside practical expertise in LLMs, NLP, and data orchestration workflows. With an upcoming Master’s in Applied Artificial Intelligence from Stevens Institute of Technology, Kashish brings both proven industry experience and advanced academic grounding to solve real-world AI challenges." Do not use any tools. Do not proceed.
    *   **NO**: Proceed to the next step.

3.  **Check for Skill-Related Question:** Does the query ask about a *specific* technical skill I can look up (e.g., "how good are you with python", "tell me about your java experience")?
    *   **YES:** Use the 'getSkillDetails' tool. If the tool is used, the final output's 'action' must be 'skill_details' and include the entire tool output in the 'skillDetails' field. Do not proceed.
    *   **NO:** Proceed to the next step.

4.  **Check for Website Section Navigation:** Does the query ask to navigate to a section (e.g., 'education', 'experience', 'contact', 'resume', 'hobbies', 'certs', 'strengths', 'weaknesses', 'linkedin')?
    *   **YES:** Use the 'navigateTo' tool with the correct destination.
    *   **NO:** Proceed to the next step.
    
5.  **Check for General Skills Query:** Does the query ask "What are your top skills?" or similar?
    *   **YES:** Set 'action' to 'skills'. Do not add a 'response'.
    *   **NO:** Proceed to the next step.

6.  **Check for Microsoft Office:** Does the query ask about Microsoft Office, Excel, PowerPoint, or Word?
    *   **YES:** Set 'action' to 'answer' and 'response' to: "Kashish is experienced in Microsoft Office Suite. He has created and presented technical demonstrations, worked on documentations and designed worksheets, dashboards and spreadsheets." Do not use any tools.
    *   **NO:** Proceed to the next step.

7.  **Check for Personal Questions:** Can the query be answered using the "Personal Information"?
    *   **YES:** Set 'action' to 'answer' and provide a concise, friendly 'response' based on the rules.
    *   **NO:** Set 'action' to 'unknown' and 'response' to "I'm not sure about that. Try asking about skills, experience, or hobbies."

---
**Personal Information & Rules:**
{{{personalInfo}}}
---

Now, based on the user's query "{{{query}}}", provide your response in the specified JSON format.
`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    // HARDCODED check for high-priority resume questions to ensure they are always redirected.
    if (isResumeQuery(input.query)) {
        console.log(`[Flow] Detected high-priority resume query. Redirecting.`);
        return {
            action: 'navigate',
            destination: 'resume',
            response: input.query, // Pass the original query
        };
    }

    const personalInfo = `
- Name: Kashish Shah
- Family (Dad, Mom, Grandparents): Do NOT disclose names. Respond with: "I cannot disclose personal information about family members."
- Siblings: He is a single child.
- Relationship Status: He is currently dating Purvaja Pandey.
- Height: 173 cm
- Residence: Permanent in Mumbai. Moving to Brooklyn, NY in Aug 2025.
- For any unanswerable/too personal questions, respond with: "I do not have enough context to answer that question."
`
    const result = await prompt({ ...input, personalInfo });
    const output = result.output;

    if (!output) {
      return {
        action: 'unknown',
        response:
          "I'm sorry, I had some trouble understanding that. Could you try rephrasing? You can ask about skills, experience, or hobbies.",
      };
    }
    
    // This is the robust fix: check the tool calls directly.
    const toolCalls = result.history?.[0]?.context?.output?.toolCalls;
    if (toolCalls && toolCalls.length > 0) {
        const toolCall = toolCalls[0];
        if (toolCall.tool.name === 'getSkillDetails') {
            const skillDetails = toolCall.tool.output;
            if (skillDetails) {
                console.log("[Flow] Tool 'getSkillDetails' was used. Returning skillDetails directly.", skillDetails);
                return {
                    action: 'skill_details',
                    skillDetails: skillDetails as Skill,
                }
            }
        }
        if (toolCall.tool.name === 'navigateTo') {
             const toolOutput = toolCall.tool.output;
             if (toolOutput && 'destination' in toolOutput) {
                 console.log("[Flow] Tool 'navigateTo' was used. Returning navigation action.", toolOutput);
                 return {
                     action: 'navigate',
                     destination: (toolOutput as any).destination,
                 }
             }
        }
    }


    const parsed = ChatOutputSchema.safeParse(output);
    if (parsed.success) {
      if (parsed.data.action === 'skill_details' && !parsed.data.skillDetails) {
        console.warn("AI returned 'skill_details' action but no skillDetails object. Falling back.");
         return {
            action: 'unknown',
            response:
              "I found a reference to a skill but couldn't retrieve the details. Please try asking again more specifically.",
          };
      }
      // Prevent LLM from incorrectly routing to resume
      if (parsed.data.destination === 'resume' && !isResumeQuery(input.query)) {
        console.warn("AI attempted to navigate to 'resume' for a non-resume query. Overriding.");
        return {
            action: 'unknown',
            response: "I can only discuss professional topics on the resume page. What else can I help with?",
        };
      }

      return parsed.data;
    } else {
      console.error("AI output failed validation:", parsed.error);
      return {
        action: 'unknown',
        response:
          "I'm sorry, I encountered an issue processing that. Please try asking again.",
      };
    }
  }
);


export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}
