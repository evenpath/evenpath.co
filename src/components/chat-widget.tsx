
'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User, Send, MessageSquare, X, MessageSquarePlus, ArrowRight, Loader } from 'lucide-react';
import { cn } from '@/lib/utils';
import { aiPoweredChatSupport } from '@/ai/flows/ai-powered-chat-support';
import { saveChatToFirestore } from '@/ai/flows/save-chat-to-firestore';
import { useChatStore } from '@/hooks/use-chat-store';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  suggestedFollowUps?: string[];
};

type ChatStage = 'collectingInfo' | 'chatting' | 'finished';

const initialWelcomeMessage: Message = {
  role: 'assistant',
  content: "Welcome to EvenPath! To get started, could you please tell me your name?",
};

export default function ChatWidget() {
  const {
    isOpen,
    setIsOpen,
    input,
    setInput,
    prompt,
    setPrompt,
    activeContextualQuestion,
  } = useChatStore();

  const [messages, setMessages] = useState<Message[]>([initialWelcomeMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [stage, setStage] = useState<ChatStage>('collectingInfo');
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      setTimeout(() => {
        scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
      }, 100);
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      if (prompt) {
        handleContextualQuestion(prompt);
        setPrompt(null);
      }
    } else {
      // When closing the chat, if it was in 'chatting' mode, save it.
      if (stage === 'chatting' && messages.length > 2) {
        setStage('finished');
        saveChatToFirestore({
          name: userInfo.name,
          email: userInfo.email,
          chatHistory: messages.map(m => ({ role: m.role, content: m.content })),
        }).then(() => {
            console.log("Chat saved to Firestore.");
        }).catch(error => {
            console.error("Failed to save chat:", error);
        });
      }
      // Reset for next time
      resetChat();
    }
  }, [isOpen]);

  const resetChat = () => {
    setMessages([initialWelcomeMessage]);
    setStage('collectingInfo');
    setUserInfo({ name: '', email: '' });
    setInput('');
  };

  const handleContextualQuestion = async (question: string) => {
    // If user clicks a contextual question, we assume they want to chat.
    // If we don't have their info, we need to get it first.
    if (stage === 'collectingInfo' && !userInfo.name) {
       setPrompt(question); // Save question for later
       setIsOpen(true);
       // The standard welcome flow will take over.
    } else {
       // We have user info, or they are already chatting.
       setIsOpen(true);
       await handleSendMessage(question);
    }
  };

  const handleInfoCollection = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    let nextAssistantMessage: Message;

    if (!userInfo.name) {
      setUserInfo({ ...userInfo, name: input });
      nextAssistantMessage = {
        role: 'assistant',
        content: `Great to meet you, ${input}! What's your email address?`,
      };
    } else {
      setUserInfo({ ...userInfo, email: input });
      nextAssistantMessage = {
        role: 'assistant',
        content: `Thanks! I have your email. How can I help you today?`,
        suggestedFollowUps: [
          "What services do you offer?",
          "Tell me about your company",
          "How can I contact you?",
        ],
      };
      setStage('chatting');
      // If there was a pending contextual question, ask it now.
      if (prompt) {
        handleSendMessage(prompt);
        setPrompt(null);
      }
    }
    
    setMessages(prev => [...prev, userMessage, nextAssistantMessage]);
    setInput('');
    inputRef.current?.focus();
  };

  const handleSendMessage = async (messageContent: string) => {
    if (!messageContent.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: messageContent };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMessage].map(m => ({ role: m.role, content: m.content }));
      const response = await aiPoweredChatSupport({ message: messageContent, chatHistory });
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
    } else {
      handleSendMessage(input);
      setInput('');
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    if (!isOpen) {
        setIsOpen(true);
    }
    handleSendMessage(question);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
        <div
          className={cn(
            "transition-all duration-300 ease-out",
            activeContextualQuestion && !isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
          )}
        >
          <Button
            variant="outline"
            className="rounded-lg shadow-lg bg-white hover:bg-gray-50 border border-gray-200 text-sm h-auto py-3 px-4 group hover:shadow-xl transition-all duration-200"
            onClick={() => handleContextualQuestion(activeContextualQuestion!)}
          >
            <MessageSquarePlus className="mr-2 h-4 w-4 text-gray-600 group-hover:text-gray-800" />
            <span className="text-gray-700 font-medium">{activeContextualQuestion}</span>
          </Button>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              className={cn(
                "h-14 w-14 rounded-full shadow-lg transition-all duration-200",
                "bg-gray-900 hover:bg-gray-800 text-white",
                "hover:shadow-xl hover:scale-105"
              )}
              size="icon"
            >
              <X className={cn("transition-transform duration-300", isOpen ? "rotate-0 scale-100" : "-rotate-90 scale-0")} size={22} />
              <MessageSquare className={cn("absolute transition-transform duration-300", isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100")} size={22} />
              <span className="sr-only">Toggle Chat</span>
            </Button>
          </SheetTrigger>

          <SheetContent className="w-full max-w-md flex flex-col p-0 border-l border-gray-200" side="right">
            <SheetHeader className="p-6 border-b border-gray-100 bg-white">
              <SheetTitle className='flex items-center gap-3 text-lg font-semibold text-gray-900'>
                <div className="h-8 w-8 rounded-lg bg-gray-900 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="flex flex-col items-start">
                  <span>Support Assistant</span>
                  <span className="text-xs text-gray-500 font-normal">Typically responds instantly</span>
                </div>
              </SheetTitle>
            </SheetHeader>

            <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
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

              <div className="p-4 border-t border-gray-200 bg-white">
                <form onSubmit={handleSubmit} className="flex items-center gap-3">
                  <Input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                        stage === 'collectingInfo' 
                        ? (!userInfo.name ? "Your name..." : "Your email...")
                        : "Type your message..."
                    }
                    autoComplete="off"
                    className="h-10 text-sm rounded-lg border-gray-300 focus-visible:ring-1 focus-visible:ring-gray-900 focus-visible:border-gray-900"
                    disabled={isLoading}
                    type={stage === 'collectingInfo' && userInfo.name ? 'email' : 'text'}
                  />
                  <Button type="submit" size="icon" className={cn("h-10 w-10 rounded-lg bg-gray-900 hover:bg-gray-800 transition-colors duration-200", "disabled:opacity-50 disabled:cursor-not-allowed")} disabled={isLoading || !input.trim()}>
                    <Send className="h-4 w-4 text-white" />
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
