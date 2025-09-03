'use server';

import { chat } from "@/ai/flows/chat";
import type { ChatInput, ChatOutput } from "@/ai/flows/chat.types";
import { analyzeResume } from "@/ai/flows/analyze-resume";
import type { AnalyzeResumeInput, AnalyzeResumeOutput } from "@/ai/flows/analyze-resume.types";
import { findSkillByName, type Skill } from "@/services/data-service";

export async function handleChatQuery(input: ChatInput): Promise<ChatOutput> {
    try {
        const output = await chat(input);
        return output;
    } catch (error) {
        console.error("Error in chat flow:", error);
        return {
            action: 'unknown',
            response: "Sorry, I encountered an error. Please try again."
        }
    }
}

export async function handleResumeQuery(input: AnalyzeResumeInput): Promise<AnalyzeResumeOutput> {
    try {
        const output = await analyzeResume(input);
        return output;
    } catch (error) {
        console.error("Error in resume analysis flow:", error);
        return {
            answer: "Sorry, I encountered an error while analyzing the resume. Please try again."
        }
    }
}

/**
 * Directly fetches skill details by name.
 * This is a more reliable alternative to going through the chat AI for simple lookups.
 */
export async function getSkillDetailsByName(skillName: string): Promise<Skill | undefined> {
    try {
        const skill = await findSkillByName(skillName);
        return skill;
    } catch (error) {
        console.error(`Error fetching skill details for "${skillName}":`, error);
        return undefined;
    }
}
