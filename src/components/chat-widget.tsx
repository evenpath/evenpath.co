
'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User, Send, MessageSquare, X, MessageSquarePlus, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { aiPoweredChatSupport } from '@/ai/flows/ai-powered-chat-support';
import { useChatStore } from '@/hooks/use-chat-store';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  suggestedFollowUps?: string[];
};

const initialMessage: Message = {
    role: 'assistant',
    content: "Welcome to EvenPath! I'm an AI assistant. You can ask me about our services, our mission, or how to get in touch. How can I help you today?",
    suggestedFollowUps: [
        "What services do you offer?",
        "Tell me about your company vision.",
        "How can I contact you?",
    ]
};

const ChatLogo = () => (
  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-400">
      <Sparkles className="h-5 w-5 text-white" />
  </div>
);


export default function ChatWidget() {
  const { 
    isOpen, 
    setIsOpen, 
    input, 
    setInput, 
    prompt, 
    setPrompt,
    activeContextualQuestion
  } = useChatStore();
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        setTimeout(() => {
            scrollAreaRef.current?.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
              });
        }, 100)
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      if (prompt) {
        handleSendMessage(prompt);
        setPrompt(null);
      }
      inputRef.current?.focus();
    }
  }, [isOpen, prompt]);


  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: messageContent };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMessage].map(m => ({ role: m.role, content: m.content }));
      const response = await aiPoweredChatSupport({ message: messageContent, chatHistory });
      const assistantMessage: Message = { 
        role: 'assistant', 
        content: response.response,
        suggestedFollowUps: response.suggestedFollowUps,
       };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = { role: 'assistant', content: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
    setInput('');
  };

  const handleSuggestedQuestion = (question: string) => {
    if (!isOpen) {
        setIsOpen(true);
    }
    handleSendMessage(question);
  }

  const handleContextualQuestionClick = () => {
    if (activeContextualQuestion) {
      setPrompt(activeContextualQuestion);
      setIsOpen(true);
    }
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Contextual Question */}
        <div 
          className={cn(
            "transition-all duration-300 ease-in-out",
            activeContextualQuestion && !isOpen ? "opacity-100 -translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
            )}
        >
          <Button
            variant="outline"
            className="rounded-full shadow-lg bg-white/80 backdrop-blur-sm hover:bg-white text-sm h-auto py-3 px-5 group"
            onClick={handleContextualQuestionClick}
          >
            <MessageSquarePlus className="mr-2 h-4 w-4 text-primary transition-transform group-hover:scale-110" />
            {activeContextualQuestion}
          </Button>
        </div>

        {/* Chat Toggle Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    className="h-16 w-16 rounded-full shadow-lg transition-transform duration-300 bg-gradient-to-br from-blue-500 to-emerald-400 hover:scale-110 animate-pulse-deep text-white"
                    size="icon"
                    onClick={() => setIsOpen(!isOpen)}
                    >
                    {isOpen ? <X size={28} /> : <MessageSquare size={28}/>}
                    <span className="sr-only">Toggle Chat</span>
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full max-w-lg flex flex-col p-0" side="right">
            <SheetHeader className="p-4 border-b text-left bg-gradient-to-br from-slate-50 to-blue-50/30">
                <SheetTitle className='flex items-center gap-3 font-headline text-blue-950'>
                    <ChatLogo /> AI Assistant
                </SheetTitle>
            </SheetHeader>
            <div className="flex-1 flex flex-col overflow-hidden bg-slate-50/50">
                <ScrollArea className="flex-1" ref={scrollAreaRef}>
                <div className="p-6 space-y-6">
                    {messages.map((message, index) => (
                    <div key={index} className='group animate-in fade-in-20 slide-in-from-bottom-4 duration-500'>
                        <div
                        className={cn(
                            'flex items-start gap-3',
                            message.role === 'user' && 'justify-end'
                        )}
                        >
                        {message.role === 'assistant' && (
                            <Avatar className="h-9 w-9 border bg-white">
                                <AvatarFallback className='bg-gradient-to-br from-blue-500 to-emerald-400'>
                                    <Sparkles className='h-5 w-5 text-white'/>
                                </AvatarFallback>
                            </Avatar>
                        )}
                        <div
                            className={cn(
                            'p-3 px-4 rounded-2xl max-w-sm shadow-md',
                            message.role === 'user'
                                ? 'bg-primary text-primary-foreground rounded-br-none'
                                : 'bg-white text-gray-800 rounded-bl-none'
                            )}
                        >
                            <p className="text-sm leading-relaxed font-body">{message.content}</p>
                        </div>
                        {message.role === 'user' && (
                            <Avatar className="h-9 w-9 border-2 border-white">
                                <AvatarFallback className='bg-slate-200'><User size={18}/></AvatarFallback>
                            </Avatar>
                        )}
                        </div>
                        {message.role === 'assistant' && message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && !isLoading && index === messages.length - 1 && (
                        <div className="flex flex-wrap items-start gap-2 pt-4 pl-12">
                            {message.suggestedFollowUps.map((q) => (
                                <Button 
                                    key={q} 
                                    variant="outline" 
                                    size="sm" 
                                    className="text-left h-auto py-2 text-xs bg-white/50 backdrop-blur-sm"
                                    onClick={() => handleSuggestedQuestion(q)}
                                >
                                    {q}
                                </Button>
                            ))}
                        </div>
                        )}
                    </div>
                    ))}
                    {isLoading && (
                    <div className="flex items-start gap-3 animate-in fade-in-20">
                        <Avatar className="h-9 w-9 border bg-white">
                            <AvatarFallback className='bg-gradient-to-br from-blue-500 to-emerald-400'>
                                <Sparkles className='h-5 w-5 text-white'/>
                            </AvatarFallback>
                        </Avatar>
                        <div className="bg-white p-3 px-4 rounded-2xl max-w-xs shadow-md rounded-bl-none">
                        <p className="text-sm animate-pulse text-gray-500">Thinking...</p>
                        </div>
                    </div>
                    )}
                </div>
                </ScrollArea>
                <div className="p-4 border-t bg-white">
                <form onSubmit={handleSubmit} className="flex items-center gap-3">
                    <Input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything..."
                    autoComplete="off"
                    className="h-11 text-sm rounded-full bg-slate-100 focus-visible:ring-primary/50"
                    disabled={isLoading}
                    />
                    <Button type="submit" size="icon" className="h-11 w-11 rounded-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                    <Send className="h-5 w-5" />
                    <span className="sr-only">Send</span>
                    </Button>
                </form>
                </div>
            </div>
            </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
