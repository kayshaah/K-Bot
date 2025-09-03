// src/app/resume/page.tsx
'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send, Sparkles, User, Bot, Loader2, FileText, Touchpad } from 'lucide-react';
import { cn } from '@/lib/utils';
import { handleResumeQuery } from '@/app/actions';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { GuidedTour, TourStep } from '@/components/ui/guided-tour';
import { useIsMobile } from '@/hooks/use-mobile';

type ConversationTurn = {
    type: 'user' | 'bot';
    text: string;
}

const AnimatedBotMessage = ({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        setDisplayedText(''); // Reset for new messages
        let i = 0;
        const intervalId = setInterval(() => {
            setDisplayedText(text.substring(0, i + 1));
            i++;
            if (i >= text.length) {
                clearInterval(intervalId);
            }
        }, 20); // Adjust speed here
        return () => clearInterval(intervalId);
    }, [text]);
    
    return <div className="break-words">{displayedText}</div>;
};

const tourSteps: TourStep[] = [
    {
        targetId: 'k-bot-panel',
        title: 'Meet K-Bot',
        content: "This is your AI assistant. Ask any question about the resume, and I'll find the answer for you.",
        icon: <Bot className="h-5 w-5" />,
        shape: 'rectangle',
        padding: { top: 10, right: 4, bottom: 10, left: 4 },
    },
    {
        targetId: 'resume-input-field',
        title: 'Ask a Question',
        content: "Type your questions here. For example, 'What are his top skills?' or 'Summarize his experience.'",
        icon: <Touchpad className="h-5 w-5" />,
        shape: 'rectangle',
        padding: { top: 4, right: 4, bottom: 4, left: 4 },
    },
    {
        targetId: 'resume-image',
        title: 'The Resume',
        content: 'You can review the full resume document here while you chat with K-Bot.',
        icon: <FileText className="h-5 w-5" />,
        shape: 'rectangle',
        padding: { top: 4, right: 4, bottom: 4, left: 4 },
    },
];

function ResumePageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [inputValue, setInputValue] = useState('');
    const [conversation, setConversation] = useState<ConversationTurn[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const lastMessageRef = useRef<HTMLDivElement>(null);
    const [showTour, setShowTour] = useState(false);
    const isMobile = useIsMobile();
    const processedQueryRef = useRef(false);

    const handleQuerySubmit = async (query?: string) => {
        const userQuery = query || inputValue;
        if (!userQuery.trim() || isProcessing) return;

        setConversation(prev => [...prev, { type: 'user', text: userQuery }]);
        setInputValue('');
        setIsProcessing(true);

        const result = await handleResumeQuery({ query: userQuery });

        setConversation(prev => [...prev, { type: 'bot', text: result.answer }]);
        setIsProcessing(false);
    };

    useEffect(() => {
        if (isMobile) return;
        if (sessionStorage.getItem('resumeTourCompleted')) {
            setShowTour(false);
        } else {
            const timer = setTimeout(() => setShowTour(true), 1000);
            return () => clearTimeout(timer);
        }
    }, [isMobile]);

    // Effect to handle incoming query from URL
    useEffect(() => {
      const initialQuery = searchParams.get('q');
      if (initialQuery && !processedQueryRef.current) {
        processedQueryRef.current = true; // Mark as processed
        handleQuerySubmit(initialQuery);
        // Clean the URL
        router.replace('/resume', { scroll: false });
      }
    }, [searchParams, router]);


    const handleTourEnd = () => {
        setShowTour(false);
        sessionStorage.setItem('resumeTourCompleted', 'true');
    };

    useEffect(() => {
        if (lastMessageRef.current) {
            lastMessageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [conversation]);


    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleQuerySubmit();
        }
    };

    return (
        <div className="min-h-screen w-full bg-background text-foreground flex flex-col md:flex-row font-body transition-all duration-500 ease-in-out">
            <GuidedTour steps={tourSteps} isVisible={showTour} onTourEnd={handleTourEnd} />

            <Button
                variant="ghost"
                size="icon"
                className="fixed top-4 left-4 z-50 h-10 w-10 text-muted-foreground/80 hover:bg-muted/50 hover:text-foreground"
                onClick={() => router.push('/')}
            >
                <ArrowLeft className="h-5 w-5" />
            </Button>
            
            <div id="k-bot-panel" className="flex flex-col md:fixed md:top-0 md:left-0 md:h-screen w-full md:w-[25%] lg:w-[20%] bg-muted/50 border-b md:border-r p-4 h-[50vh] md:h-full">
                <div className="p-2 pt-12">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
                        <Sparkles className="h-6 w-6" />
                        K-Bot
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1">Ask me anything about the resume!</p>
                </div>

                <ScrollArea className="flex-grow my-4">
                    <div className="space-y-4 pr-3">
                        {conversation.map((turn, index) => (
                            <div 
                                key={index} 
                                ref={index === conversation.length - 1 ? lastMessageRef : null}
                                className={cn("flex items-start gap-2", turn.type === 'user' ? 'justify-end' : 'justify-start')}
                            >
                                {turn.type === 'bot' && <Avatar className="w-6 h-6 shrink-0 border border-primary/50"><AvatarFallback className="bg-transparent text-primary text-xs"><Bot size={14} /></AvatarFallback></Avatar>}
                                <div className={cn("max-w-full text-sm p-3 rounded-lg", turn.type === 'bot' ? 'bg-background' : 'bg-primary text-primary-foreground')}>
                                     <AnimatedBotMessage text={turn.text} />
                                </div>
                                {turn.type === 'user' && <Avatar className="w-6 h-6 shrink-0"><AvatarFallback className="bg-muted-foreground/20 text-muted-foreground text-xs"><User size={14} /></AvatarFallback></Avatar>}
                            </div>
                        ))}
                        {isProcessing && (
                            <div className="flex items-start gap-2 justify-start" ref={lastMessageRef}>
                                <Avatar className="w-6 h-6 shrink-0 border border-primary/50"><AvatarFallback className="bg-transparent text-primary text-xs"><Bot size={14} /></AvatarFallback></Avatar>
                                <div className="max-w-xs text-sm p-3 rounded-lg bg-background flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                    <span className="text-muted-foreground italic">Thinking...</span>
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>

                <div id="resume-input" className="mt-auto relative">
                    <div className="relative overflow-hidden">
                         <Input
                            id="resume-input-field"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder=""
                            className="pr-10 bg-background h-10 w-full"
                            disabled={isProcessing}
                        />
                         {!inputValue && (
                            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none w-[calc(100%-2.5rem)] overflow-hidden">
                                <span className="text-muted-foreground animate-slide-in-out whitespace-nowrap text-sm">
                                    e.g., &apos;What are his top skills?&apos;
                                </span>
                            </div>
                        )}
                        <Button
                            size="icon"
                            variant="ghost"
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                            onClick={() => handleQuerySubmit()}
                            disabled={isProcessing || !inputValue.trim()}
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <main id="resume-viewer" className="w-full md:w-[75%] lg:w-[80%] md:ml-[25%] lg:ml-[20%] p-4 md:p-8 lg:p-12 overflow-y-auto">
                <div className="w-full max-w-4xl mx-auto flex justify-center items-start h-full py-4 md:py-12">
                     <div id="resume-image" className="bg-white rounded-lg shadow-2xl w-full aspect-[1/1.414] animate-fade-in-down overflow-hidden">
                        <Image
                            src="/assets/resume.jpg"
                            alt="Kashish Shah's Resume"
                            width={827}
                            height={1169}
                            className="object-contain w-full h-full"
                            priority
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default function ResumePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResumePageContent />
        </Suspense>
    );
}
