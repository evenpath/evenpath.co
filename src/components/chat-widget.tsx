
'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from '@/components/ui/sheet';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User, Send, MessageSquare, X, ArrowRight, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { aiPoweredChatSupport } from '@/ai/flows/ai-powered-chat-support';
import { useChatStore } from '@/hooks/use-chat-store';
import { useSchedulingStore } from '@/hooks/use-scheduling-store';
import { useIsMobile } from '@/hooks/use-mobile';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  suggestedFollowUps?: string[];
};

type ChatStage = 'chatting' | 'collectingInfo' | 'finished';

const initialWelcomeMessage: Message = {
  role: 'assistant',
  content: "Welcome to EvenPath! How can I help you today?",
  suggestedFollowUps: [
    "What services do you offer?",
    "Tell me about your company",
    "How can I contact you?",
  ],
};

function ChatContent({ onScheduleClick }: { onScheduleClick: () => void }) {
  const { input, setInput, activeContextualQuestion, setActiveContextualQuestion } = useChatStore();
  const [messages, setMessages] = useState<Message[]>([initialWelcomeMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [stage, setStage] = useState<ChatStage>('chatting');
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeContextualQuestion) {
        if (activeContextualQuestion.toLowerCase().includes('schedule')) {
            onScheduleClick();
        } else {
            handleSendMessage(activeContextualQuestion);
        }
        setActiveContextualQuestion(null);
    }
  }, [activeContextualQuestion, setActiveContextualQuestion, onScheduleClick]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      setTimeout(() => {
        scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
      }, 100);
    }
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [stage, messages]);

  const handleInfoCollection = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    let nextAssistantMessage: Message;

    let updatedUserInfo = { ...userInfo };

    if (!userInfo.name) {
      updatedUserInfo.name = input;
      setUserInfo(updatedUserInfo);
      nextAssistantMessage = {
        role: 'assistant',
        content: `Great, I have your name as ${input}. What is your email address?`,
      };
      setMessages(prev => [...prev, userMessage, nextAssistantMessage]);
      setInput('');
      inputRef.current?.focus();
    } else {
      updatedUserInfo.email = input;
      setUserInfo(updatedUserInfo);
      setIsLoading(true);
      setInput('');
      setMessages(prev => [...prev, userMessage]);

      try {
        const response = await aiPoweredChatSupport({
          message: "User provided contact information.",
          chatHistory: messages.map(m => ({ role: m.role, content: m.content })),
          userInfo: updatedUserInfo
        });
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.response,
          suggestedFollowUps: [],
        };
        setMessages(prev => [...prev, assistantMessage]);
        setStage('finished');
      } catch (error) {
        console.error('Chat error:', error);
        const errorMessage: Message = { role: 'assistant', content: "There was an issue saving your information. Please try again." };
        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: messageContent };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setInput('');

    try {
      const chatHistory = [...messages, userMessage].map(m => ({ role: m.role, content: m.content }));
      const response = await aiPoweredChatSupport({ message: messageContent, chatHistory });

      if (response.requestForInfo) {
        setStage('collectingInfo');
      }

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.response,
        suggestedFollowUps: response.suggestedFollowUps,
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = { role: 'assistant', content: "I'm experiencing connectivity issues. Please try your request again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    if (stage === 'collectingInfo') {
      handleInfoCollection();
    } else if (stage === 'chatting') {
      handleSendMessage(input);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    if (question.toLowerCase().includes('schedule')) {
      onScheduleClick();
      return;
    }
    setInput(question);
    handleSendMessage(question);
  };

  return (
    <>
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-6 space-y-6">
          {messages.map((message, index) => (
            <div key={index} className='animate-in fade-in-0 slide-in-from-bottom-2 duration-500'>
              <div className={cn('flex items-start gap-3', message.role === 'user' && 'justify-end')}>
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8 border border-gray-200 bg-white mt-1">
                    <AvatarFallback className='bg-gray-900 text-white'><Bot className='h-4 w-4' /></AvatarFallback>
                  </Avatar>
                )}
                <div className={cn('px-4 py-3 rounded-lg max-w-sm leading-relaxed', message.role === 'user' ? 'bg-gray-900 text-white rounded-br-sm' : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200')}>
                  <p className="text-sm">{message.content}</p>
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 border border-gray-200 bg-white mt-1">
                    <AvatarFallback className='bg-gray-100'><User size={16} className="text-gray-600" /></AvatarFallback>
                  </Avatar>
                )}
              </div>
              {message.role === 'assistant' && message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && !isLoading && index === messages.length - 1 && (
                <div className="flex flex-wrap items-start gap-2 pt-4 pl-11">
                  {message.suggestedFollowUps.map((q) => (
                    <Button key={q} variant="outline" size="sm" className="text-left h-auto py-2 px-3 text-xs bg-white hover:bg-gray-50 border-gray-200 text-gray-700 rounded-md transition-colors" onClick={() => handleSuggestedQuestion(q)}>
                      {q}
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 animate-in fade-in-0">
              <Avatar className="h-8 w-8 border border-gray-200 bg-white mt-1">
                <AvatarFallback className='bg-gray-900 text-white'><Bot className='h-4 w-4' /></AvatarFallback>
              </Avatar>
              <div className="bg-white px-4 py-3 rounded-lg max-w-xs rounded-bl-sm border border-gray-200">
                <div className="flex items-center gap-1">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-2">Typing</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="bg-white border-t border-gray-200">
        {stage === 'chatting' && (
           <div className="p-4 border-b border-gray-100">
             <Button 
               variant="outline" 
               className="w-full h-auto py-3 bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-800"
               onClick={onScheduleClick}
             >
               <Calendar className="mr-2 h-4 w-4"/>
               Schedule a discovery call
             </Button>
           </div>
         )}
        <div className="p-4">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                  stage === 'collectingInfo' 
                  ? (!userInfo.name ? "Your name..." : "Your email...")
                  : stage === 'finished'
                  ? "The chat has ended."
                  : "Type your message..."
              }
              autoComplete="off"
              className="h-10 text-sm rounded-lg border-gray-300 focus-visible:ring-1 focus-visible:ring-gray-900 focus-visible:border-gray-900"
              disabled={isLoading || stage === 'finished'}
              type={stage === 'collectingInfo' && userInfo.name ? 'email' : 'text'}
            />
            <Button type="submit" size="icon" className={cn("h-10 w-10 rounded-lg bg-gray-900 hover:bg-gray-800 transition-colors duration-200", "disabled:opacity-50 disabled:cursor-not-allowed")} disabled={isLoading || !input.trim() || stage === 'finished'}>
              <Send className="h-4 w-4 text-white" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}

export default function ChatWidget() {
  const {
    isOpen,
    setIsOpen,
    prompt,
    setPrompt,
    activeContextualQuestion,
    setActiveContextualQuestion
  } = useChatStore();

  const isMobile = useIsMobile();
  const { setIsOpen: setIsSchedulingOpen } = useSchedulingStore();
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsWidgetOpen(true);
      if (prompt) {
        setActiveContextualQuestion(prompt);
        setPrompt(null);
      }
    } else {
        setIsWidgetOpen(false);
    }
  }, [isOpen, prompt, setPrompt, setActiveContextualQuestion]);

  const handleToggleWidget = () => {
    setIsOpen(!isWidgetOpen);
  }

  const openScheduling = () => {
    setIsSchedulingOpen(true);
    setIsOpen(false);
  }

  const handleContextualQuestion = (question: string | null) => {
    if (!question) return;
    if (question.toLowerCase().includes('schedule')) {
        openScheduling();
    } else {
        setIsOpen(true);
        setActiveContextualQuestion(question);
    }
  };

  const getContextualIcon = (question: string | null) => {
      if (!question) return <Bot className="h-5 w-5 text-gray-600" />;
      if (question.toLowerCase().includes('schedule')) {
        return <Calendar className="h-5 w-5 text-gray-600" />;
      }
      return <Bot className="h-5 w-5 text-gray-600" />;
  }

  // Mobile view uses a Sheet
  if (isMobile) {
    return (
      <>
         <div
            className={cn(
                "fixed bottom-6 right-6 z-50 transition-all duration-300 ease-in-out",
                activeContextualQuestion && !isWidgetOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}
            >
             <button
                onClick={() => handleContextualQuestion(activeContextualQuestion)}
                className="group flex items-center gap-3 rounded-full bg-white pl-3 pr-4 py-2.5 shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out"
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 group-hover:bg-gray-200 transition-colors">
                    {getContextualIcon(activeContextualQuestion)}
                </span>
                <span className="text-gray-800 font-medium text-sm">{activeContextualQuestion}</span>
                <ArrowRight className="h-4 w-4 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
            </button>
        </div>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetContent className="w-full max-w-md flex flex-col p-0 border-l border-gray-200" side="right">
            <SheetHeader className="p-4 border-b bg-white flex flex-row items-center justify-between">
              <SheetTitle className='flex items-center gap-3 text-lg font-semibold text-gray-900'>
                <div className="h-8 w-8 rounded-lg bg-gray-900 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="flex flex-col items-start">
                  <span>Support Assistant</span>
                  <span className="text-xs text-gray-500 font-normal">Typically responds instantly</span>
                </div>
              </SheetTitle>
                 <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <X className="h-4 w-4" />
                    </Button>
                </SheetClose>
            </SheetHeader>
            <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
              <ChatContent onScheduleClick={openScheduling} />
            </div>
          </SheetContent>
        </Sheet>
      </>
    );
  }

  // Desktop Floating Widget
  return (
    <>
        <div
            className={cn(
                "fixed bottom-6 right-6 z-50 transition-all duration-300 ease-in-out",
                activeContextualQuestion && !isWidgetOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}
            >
             <button
                onClick={() => handleContextualQuestion(activeContextualQuestion)}
                className="group flex items-center gap-3 rounded-full bg-white pl-3 pr-4 py-2.5 shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out"
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 group-hover:bg-gray-200 transition-colors">
                    {getContextualIcon(activeContextualQuestion)}
                </span>
                <span className="text-gray-800 font-medium text-sm">{activeContextualQuestion}</span>
                <ArrowRight className="h-4 w-4 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
            </button>
        </div>

        <div className="fixed top-6 right-6 z-50">
            <div className={cn("transition-all duration-300 ease-out", isWidgetOpen ? "opacity-100" : "opacity-0 pointer-events-none -translate-y-2")}>
                <Card className="w-[400px] h-[600px] flex flex-col shadow-2xl rounded-2xl overflow-hidden">
                    <CardHeader className="p-4 border-b bg-white flex flex-row items-center justify-between">
                        <CardTitle className='flex items-center gap-3 text-lg font-semibold text-gray-900'>
                            <div className="h-8 w-8 rounded-lg bg-gray-900 flex items-center justify-center">
                                <Bot className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex flex-col items-start">
                                <span>Support Assistant</span>
                                <span className="text-xs text-gray-500 font-normal">Typically responds instantly</span>
                            </div>
                        </CardTitle>
                        <Button variant="ghost" size="icon" onClick={handleToggleWidget} className="h-8 w-8">
                            <X className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
                        <ChatContent onScheduleClick={openScheduling} />
                    </div>
                </Card>
            </div>
            
            <div className={cn("absolute top-0 right-0 transition-all duration-300 ease-out", !isWidgetOpen ? "opacity-100" : "opacity-0 pointer-events-none")}>
                <Button
                    onClick={handleToggleWidget}
                    className="h-16 w-16 rounded-full bg-gray-900 hover:bg-gray-800 shadow-lg"
                    size="icon"
                >
                    <MessageSquare className="h-8 w-8 text-white" />
                </Button>
            </div>
        </div>
    </>
  );
}
