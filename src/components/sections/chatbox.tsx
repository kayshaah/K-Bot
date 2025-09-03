// src/components/sections/chatbox.tsx
"use client";

import { useState, forwardRef } from "react";
import { FileText, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { handleChatQuery } from "@/app/actions";
import type { ChatOutput } from "@/ai/flows/chat.types";
import { useRouter } from "next/navigation";

const skillKeywords = [
  "python", "sql", "pyspark", "java", "c++", "sparql", "jinja2", "pandas",
  "aws", "microsoft azure", "data lake", "hadoop", "big data",
  "databricks", "gitlab", "marklogic", "confluence", "jira",
  "ci/cd", "github actions",
  "apache airflow", "azure data factory", "databricks workflow",
  "unit testing", "pytest",
  "llms", "generative ai", "nlp", "prompt engineering"
];

export const Chatbox = forwardRef<HTMLInputElement, { 
    onPromptSubmit: (section: string, prompt: string, response?: ChatOutput) => void;
    activeSection: string | null;
}>(({ onPromptSubmit, activeSection }, ref) => {
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [placeholder, setPlaceholder] = useState("AI & Data Solutions Engineer");
  const [errorPlaceholder, setErrorPlaceholder] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handleFocus = () => {
    setIsFocused(true);
    setErrorPlaceholder(''); // Clear any error message
    setPlaceholder("Ask me about my experience, skills, etc.");
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!inputValue) {
      setPlaceholder("AI & Data Solutions Engineer");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue && !isProcessing) {
        e.preventDefault();
        processInput();
    }
  }

  const processInput = async () => {
    if (!inputValue) return;
    
    setIsProcessing(true);
    setErrorPlaceholder('');
    
    const query = inputValue;
    const lowerCaseQuery = query.toLowerCase();

    // Check if the query is for a specific skill and navigate
    const foundSkill = skillKeywords.find(skill => lowerCaseQuery.includes(skill.toLowerCase()));
    
    if (foundSkill) {
      setInputValue('');
      setIsProcessing(false);
      onPromptSubmit(`skill:${foundSkill}`, query);
      return;
    }

    // If not a specific skill, proceed with the general AI chat query
    const result = await handleChatQuery({ query });
    
    setInputValue('');
    setIsProcessing(false);

    if (result.action === 'unknown') {
      setErrorPlaceholder(result.response || "I'm not sure. Try asking about 'education' or 'skills'.");
      return;
    }
    
    onPromptSubmit(result.action, query, result);
  }

  return (
    <div className="w-full">
      <div className="bg-card/90 backdrop-blur-sm rounded-2xl border border-border/50 shadow-lg p-2 mx-auto w-full transition-all duration-300 focus-within:border-primary/80 focus-within:ring-2 focus-within:ring-primary/50">
        <div className="flex flex-col h-28 text-left">
          <div className="flex-grow p-2">
            <Input 
                ref={ref}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder={errorPlaceholder || placeholder}
                disabled={isProcessing}
                className="w-full h-full text-lg bg-transparent border-none p-0 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 caret-primary"
            />
          </div>
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-4">
              <button onClick={() => router.push('/resume')} className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
                <FileText className="h-5 w-5" />
                <span className="text-sm font-medium hidden sm:inline">View Resume</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <p className={cn("text-xs text-muted-foreground transition-opacity", isFocused && inputValue ? 'opacity-100' : 'opacity-0')}>
                  Press <span className="bg-muted px-1.5 py-0.5 rounded-sm">Enter</span> to send
              </p>
              <Button 
                onClick={processInput}
                variant="ghost" 
                size="icon" 
                disabled={isProcessing || !inputValue}
                className={cn(
                  "rounded-full h-8 w-8 text-muted-foreground hover:bg-primary/20 hover:text-primary", 
                  (inputValue || isProcessing) ? "flex" : "hidden"
                )}
              >
                {isProcessing ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
Chatbox.displayName = "Chatbox";
