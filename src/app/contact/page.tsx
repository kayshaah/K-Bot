// src/app/contact/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Send, CornerDownLeft, Bot, User, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RobotAssistant } from '@/components/sections/robot-assistant';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(15, { message: 'Message must be at least 15 characters.' }),
});

type Step = 'name' | 'email' | 'message' | 'sending' | 'sent' | 'error';

const prompts: Record<Step, string> = {
    name: "Let's get in touch. To start, what's your name?",
    email: "Great, what's your email address?",
    message: "Perfect. What would you like to talk about?",
    sending: "Transmitting your message...",
    sent: "Message received! Thank you for reaching out. I'll get back to you soon.",
    error: "Oops! Something went wrong. Please try again or reach out directly via email."
};

export default function ContactPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('name');
  const [conversation, setConversation] = useState<{ type: 'bot' | 'user'; text: string; }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', message: '' },
    mode: 'onChange'
  });
  
  const { formState: { errors } } = form;

  useEffect(() => {
    setConversation([{ type: 'bot', text: prompts.name }]);
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation]);
  
  useEffect(() => {
      inputRef.current?.focus();
  },[currentStep])

  const handleNextStep = async () => {
    let isValid = false;
    const fieldValue = inputValue.trim();

    switch (currentStep) {
      case 'name':
        form.setValue('name', fieldValue, { shouldValidate: true });
        isValid = await form.trigger('name');
        if (isValid) {
            setConversation(prev => [...prev, { type: 'user', text: fieldValue }, { type: 'bot', text: prompts.email }]);
            setCurrentStep('email');
        }
        break;
      case 'email':
        form.setValue('email', fieldValue, { shouldValidate: true });
        isValid = await form.trigger('email');
        if (isValid) {
            setConversation(prev => [...prev, { type: 'user', text: fieldValue }, { type: 'bot', text: prompts.message }]);
            setCurrentStep('message');
        }
        break;
      case 'message':
        form.setValue('message', fieldValue, { shouldValidate: true });
        isValid = await form.trigger('message');
        if (isValid) {
            setConversation(prev => [...prev, { type: 'user', text: fieldValue }]);
            await onSubmit(form.getValues());
        }
        break;
    }
    if (isValid) {
      setInputValue('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleNextStep();
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
  }

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setConversation(prev => [...prev, { type: 'bot', text: prompts.sending }]);
    setCurrentStep('sending');
    setIsSubmitting(true);
    
    // Use the environment variable, but fall back to a default if it's not set
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mvoonvla';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setConversation(prev => [...prev, { type: 'bot', text: prompts.sent }]);
        setCurrentStep('sent');
        setTimeout(() => router.push('/'), 3000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setConversation(prev => [...prev, { type: 'bot', text: prompts.error }]);
      setCurrentStep('error');
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleRobotClick = () => {
    inputRef.current?.focus();
  }

  const renderInputField = () => {
    const commonProps = {
        value: inputValue,
        onChange: handleInputChange,
        onKeyDown: handleKeyDown,
        className: "w-full bg-transparent border-none text-base md:text-lg text-foreground placeholder:text-muted-foreground focus:ring-0 caret-primary",
        autoFocus: true,
        disabled: isSubmitting,
    };

    switch (currentStep) {
        case 'name':
            return <Input {...commonProps} ref={inputRef} name="name" placeholder="Type your name..." />;
        case 'email':
            return <Input {...commonProps} ref={inputRef} name="email" type="email" placeholder="Type your email..." />;
        case 'message':
            return <Textarea {...commonProps} name="message" placeholder="Type your message..." rows={1} className="resize-none" />;
        default:
            return null;
    }
  };

  const getKbotHint = () => {
    const name = form.getValues('name');
    const minMessageLength = 15;

    switch(currentStep) {
        case 'name': 
            return "Let's start with your name.";
        case 'email': 
            return (
                <span>
                    Nice to meet you, {name}! What's your email? It should include <code className='text-primary bg-primary/20 px-1 rounded'>@</code> and a domain like <code className='text-primary bg-primary/20 px-1 rounded'>.com</code>
                </span>
            );
        case 'message':
            const remaining = minMessageLength - (inputValue?.length || 0);
            if (remaining > 0) {
                 return `What's on your mind? (at least ${remaining} more character${remaining > 1 ? 's' : ''})`;
            }
            return "Perfect, that looks great! Press Enter to send.";
        default: 
            return "I'm here to help!";
    }
  }
  
  const renderStatusIndicator = () => {
    switch (currentStep) {
      case 'sending':
        return (
          <div className="mt-auto pt-4 text-center animate-fade-in-down flex flex-col items-center">
            <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
            <p className="text-lg">Sending your message...</p>
          </div>
        );
      case 'sent':
        return (
          <div className="mt-auto pt-4 text-center animate-fade-in-down flex flex-col items-center">
            <CheckCircle2 className="h-12 w-12 text-green-500 mb-4" />
            <p className="text-lg">Thank you!</p>
            <p className="text-muted-foreground">Redirecting you back to the main interface...</p>
          </div>
        );
      case 'error':
        return (
             <div className="mt-auto pt-4 text-center animate-fade-in-down flex flex-col items-center">
                <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
                <p className="text-lg">Submission Failed</p>
                <p className="text-muted-foreground">Please check your connection or try again later.</p>
                <Button onClick={() => router.push('/')} className="mt-4">Go Back</Button>
             </div>
        )
      default:
        return (
          <div className="mt-auto pt-4 animate-fade-in">
             <div className="relative">
                 <div className="bg-background border border-border rounded-lg p-2 flex items-center gap-2 focus-within:border-primary/80 focus-within:ring-2 focus-within:ring-primary/50 transition-all duration-300">
                     {renderInputField()}
                     <Button variant="ghost" size="icon" onClick={handleNextStep} className="text-muted-foreground hover:bg-primary/20 hover:text-primary" disabled={isSubmitting}>
                         <CornerDownLeft />
                     </Button>
                 </div>
                  <p className="text-xs text-muted-foreground mt-2 pl-2">
                     Press <span className="bg-muted px-1.5 py-0.5 rounded-sm">Enter</span> to send
                 </p>
             </div>
         </div>
        );
    }
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col items-center justify-center p-4 font-mono relative overflow-hidden">
      
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 left-4 md:top-6 md:left-6 z-20 h-10 w-10 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
        onClick={() => router.push('/')}
      >
        <ArrowLeft className="h-5 w-5" />
      </Button>

      <RobotAssistant
        isVisible={true}
        onRobotClick={handleRobotClick}
        activeSection={'contact'}
        position="top-right"
        hints={[getKbotHint()]}
      />

      <div className="w-full max-w-2xl h-[80vh] md:h-[70vh] flex flex-col z-10">
        <div className="flex-grow overflow-y-auto space-y-6 pr-4 pb-4">
            {conversation.map((item, index) => (
                <div key={index} className={cn("flex items-start gap-3 animate-fade-in-down", item.type === 'user' ? 'justify-end' : 'justify-start')}>
                    {item.type === 'bot' && <Avatar className="border-2 border-primary/50 shrink-0"><AvatarFallback className="bg-transparent text-primary"><Bot size={20} /></AvatarFallback></Avatar>}
                    <div className={cn("max-w-md p-3 md:p-4 rounded-xl text-sm md:text-base", item.type === 'bot' ? 'bg-muted' : 'bg-primary text-primary-foreground')}>
                        <p>{item.text}</p>
                    </div>
                    {item.type === 'user' && <Avatar className="border-2 border-muted-foreground/50 shrink-0"><AvatarFallback className="bg-transparent text-muted-foreground"><User size={20} /></AvatarFallback></Avatar>}
                </div>
            ))}
            {isSubmitting && conversation[conversation.length - 1]?.text !== prompts.sending && (
                <div className="flex items-start gap-3 justify-start animate-fade-in-down">
                    <Avatar className="border-2 border-primary/50 shrink-0"><AvatarFallback className="bg-transparent text-primary"><Bot size={20} /></AvatarFallback></Avatar>
                    <div className="max-w-md p-4 rounded-xl bg-muted">
                        <Loader2 className="animate-spin text-primary" />
                    </div>
                </div>
            )}
            <div ref={endOfMessagesRef} />
        </div>
        
        {renderStatusIndicator()}
        
      </div>
    </div>
  );
}
