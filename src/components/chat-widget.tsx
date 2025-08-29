
'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Send, MessageSquare, X, MessageSquarePlus, Zap, ArrowUp } from 'lucide-react';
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
    content: "Welcome to EvenPath! I'm your AI assistant, ready to help with anything you need. What would you like to explore today?",
    suggestedFollowUps: [
        "What services do you offer?",
        "Tell me about your company vision",
        "How can I get in touch?"
    ]
};

const ChatLogo = () => (
    <div className="relative flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-400/20 to-transparent rounded-xl"></div>
        <Zap className="h-5 w-5 text-white relative z-10" />
        <div className="absolute inset-0 rounded-xl bg-white/10 backdrop-blur-sm"></div>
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
  }, [isOpen, prompt, setPrompt]);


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
      const errorMessage: Message = { role: 'assistant', content: "I'm having trouble connecting right now. Please try again in a moment." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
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
      <div className="fixed bottom-8 right-8 z-50 flex items-end gap-4">
        {/* Contextual Question Bubble */}
        <div 
          className={cn(
            "transition-all duration-500 ease-out transform-gpu",
            activeContextualQuestion && !isOpen 
              ? "opacity-100 translate-y-0 scale-100" 
              : "opacity-0 translate-y-4 scale-95 pointer-events-none"
            )}
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-300"></div>
            <Button
              variant="outline"
              className="relative rounded-2xl shadow-xl bg-white/90 backdrop-blur-md hover:bg-white border-0 text-sm h-auto py-4 px-6 group hover:shadow-2xl transition-all duration-300"
              onClick={handleContextualQuestionClick}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-50 to-indigo-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <MessageSquarePlus className="mr-3 h-4 w-4 text-violet-600 transition-transform group-hover:scale-110 relative z-10" />
              <span className="relative z-10 font-medium text-gray-700">{activeContextualQuestion}</span>
            </Button>
          </div>
        </div>

        {/* Enhanced Chat Toggle Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                  <Button
                      className={cn(
                        "relative h-16 w-16 rounded-full shadow-2xl transition-all duration-300 transform-gpu",
                        "bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500",
                        "hover:scale-110 hover:shadow-violet-500/25",
                        "text-white border-2 border-white/20",
                        "before:absolute before:inset-0 before:rounded-full before:bg-white/10 before:backdrop-blur-sm",
                        isOpen ? "rotate-90" : "animate-pulse"
                      )}
                      size="icon"
                      onClick={() => setIsOpen(!isOpen)}
                      >
                      <div className="relative z-10 transition-transform duration-300">
                        {isOpen ? <X size={28} /> : <MessageSquare size={28}/>}
                      </div>
                      <span className="sr-only">Toggle Chat</span>
                  </Button>
                </div>
            </SheetTrigger>
            
            <SheetContent className="w-full max-w-md flex flex-col p-0 border-0 shadow-2xl" side="right">
              {/* Enhanced Header */}
              <SheetHeader className="p-6 border-b border-gray-100/50 bg-gradient-to-br from-gray-50 via-violet-50/30 to-indigo-50/30">
                  <SheetTitle className='flex items-center gap-4 text-xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent'>
                      <ChatLogo /> 
                      <div className="flex flex-col items-start">
                        <span>AI Assistant</span>
                        <span className="text-xs text-gray-500 font-normal">Always here to help</span>
                      </div>
                  </SheetTitle>
              </SheetHeader>
              
              {/* Chat Area */}
              <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-b from-gray-50/50 to-white">
                  <ScrollArea className="flex-1" ref={scrollAreaRef}>
                  <div className="p-6 space-y-8">
                      {messages.map((message, index) => (
                      <div key={index} className='group animate-in fade-in-50 slide-in-from-bottom-8 duration-700'>
                          <div
                          className={cn(
                              'flex items-start gap-4',
                              message.role === 'user' && 'justify-end'
                          )}
                          >
                          {message.role === 'assistant' && (
                              <div className="relative">
                                <div className="absolute -inset-1 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl blur opacity-20"></div>
                                <Avatar className="relative h-10 w-10 border-2 border-white shadow-lg">
                                    <AvatarFallback className='bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500'>
                                        <Zap className='h-5 w-5 text-white'/>
                                    </AvatarFallback>
                                </Avatar>
                              </div>
                          )}
                          
                          <div
                              className={cn(
                              'relative px-5 py-4 rounded-2xl max-w-xs shadow-lg transition-all duration-300 group-hover:shadow-xl',
                              message.role === 'user'
                                  ? 'bg-gradient-to-br from-violet-500 to-indigo-500 text-white rounded-br-md shadow-violet-500/25 border border-white/20'
                                  : 'bg-white text-gray-800 rounded-bl-md border border-gray-100 shadow-gray-200/50'
                              )}
                          >
                              {message.role === 'assistant' && (
                                <div className="absolute inset-0 bg-gradient-to-br from-violet-50/50 to-indigo-50/50 rounded-2xl rounded-bl-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                              )}
                              <p className="text-sm leading-relaxed font-medium relative z-10">{message.content}</p>
                          </div>
                          
                          {message.role === 'user' && (
                              <Avatar className="h-10 w-10 border-2 border-gray-200 shadow-lg">
                                  <AvatarFallback className='bg-gradient-to-br from-gray-100 to-gray-200'>
                                    <User size={18} className="text-gray-600"/>
                                  </AvatarFallback>
                              </Avatar>
                          )}
                          </div>
                          
                          {/* Enhanced Suggested Follow-ups */}
                          {message.role === 'assistant' && message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && !isLoading && index === messages.length - 1 && (
                          <div className="flex flex-wrap items-start gap-3 pt-5 pl-14">
                              {message.suggestedFollowUps.map((q, idx) => (
                                  <div key={q} className="relative group/btn">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-violet-400 to-indigo-400 rounded-xl blur opacity-0 group-hover/btn:opacity-30 transition duration-300"></div>
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className={cn(
                                          "relative text-left h-auto py-3 px-4 text-xs font-medium rounded-xl",
                                          "bg-white/80 backdrop-blur-sm border-gray-200",
                                          "hover:bg-white hover:shadow-lg hover:border-violet-300",
                                          "transition-all duration-300 transform hover:scale-105",
                                          "animate-in fade-in-50 slide-in-from-bottom-4"
                                        )}
                                        style={{ animationDelay: `${idx * 100}ms` }}
                                        onClick={() => handleSuggestedQuestion(q)}
                                    >
                                        {q}
                                    </Button>
                                  </div>
                              ))}
                          </div>
                          )}
                      </div>
                      ))}
                      
                      {/* Enhanced Loading State */}
                      {isLoading && (
                      <div className="flex items-start gap-4 animate-in fade-in-50">
                          <div className="relative">
                            <div className="absolute -inset-1 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl blur opacity-20"></div>
                            <Avatar className="relative h-10 w-10 border-2 border-white shadow-lg">
                                <AvatarFallback className='bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500'>
                                    <Zap className='h-5 w-5 text-white animate-pulse'/>
                                </AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="bg-white px-5 py-4 rounded-2xl max-w-xs shadow-lg rounded-bl-md border border-gray-100">
                            <div className="flex items-center gap-2">
                              <div className="flex gap-1">
                                <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                              </div>
                              <span className="text-sm text-gray-500 font-medium">Thinking</span>
                            </div>
                          </div>
                      </div>
                      )}
                  </div>
                  </ScrollArea>
                  
                  {/* Enhanced Input Area */}
                  <div className="p-6 border-t border-gray-100/50 bg-white/80 backdrop-blur-sm">
                    <form onSubmit={handleSubmit} className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask me anything..."
                        autoComplete="off"
                        className={cn(
                          "h-12 text-sm rounded-2xl pr-4 pl-5",
                          "bg-gray-50/80 backdrop-blur-sm border-gray-200",
                          "focus-visible:ring-2 focus-visible:ring-violet-500/20 focus-visible:border-violet-400",
                          "placeholder:text-gray-400 font-medium",
                          "transition-all duration-300"
                        )}
                        disabled={isLoading}
                        />
                      </div>
                      <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur opacity-30"></div>
                        <Button 
                          type="submit"
                          size="icon" 
                          className={cn(
                            "relative h-12 w-12 rounded-2xl shadow-lg",
                            "bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500",
                            "hover:shadow-xl hover:shadow-violet-500/25 hover:scale-105",
                            "transition-all duration-300 transform-gpu",
                            "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                          )}
                          disabled={isLoading || !input.trim()}
                        >
                          <ArrowUp className="h-5 w-5 text-white" />
                          <span className="sr-only">Send</span>
                        </Button>
                      </div>
                    </form>
                  </div>
              </div>
            </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

    