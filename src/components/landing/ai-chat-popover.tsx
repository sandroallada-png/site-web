'use client';
import { useRef, useState, useEffect } from 'react';
import {
  BotMessageSquare,
  Send,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { chatAction } from '@/app/actions';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import ReactMarkdown from 'react-markdown';


export function AiChatPopover() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'ai', text: "Bonjour ! Comment puis-je vous aider à mieux manger aujourd'hui ?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        setTimeout(() => {
            scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]')?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
        }, 100);
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
        const response = await chatAction({ message: inputValue });
        const aiResponse: Message = {
            id: Date.now() + 1,
            sender: 'ai',
            text: response,
        };
        setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
        console.error(error);
        const aiErrorMessage: Message = {
            id: Date.now() + 1,
            sender: 'ai',
            text: "Désolé, je rencontre un problème. Veuillez réessayer plus tard.",
        };
        setMessages(prev => [...prev, aiErrorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="default"
            size="icon"
            className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full shadow-lg"
          >
            <BotMessageSquare className="h-8 w-8" />
            <span className="sr-only">Assistant personnel</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 mr-4 mb-2 p-0" side="top" align="end">
          <div className="flex h-[28rem] flex-col">
            <div className="flex-shrink-0 border-b p-4">
              <h4 className="font-medium leading-none">Assistant Personnel</h4>
              <p className="text-sm text-muted-foreground">
                Votre assistant nutritionnel
              </p>
            </div>
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-end gap-2",
                      message.sender === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.sender === 'ai' && (
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <BotMessageSquare className="h-5 w-5" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[75%] rounded-lg p-3 text-sm",
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <ReactMarkdown
                        components={{
                            p: ({node, ...props}) => <p className="mb-0" {...props} />,
                        }}
                      >
                        {message.text}
                      </ReactMarkdown>
                    </div>
                  </div>
                ))}
                 {isLoading && (
                  <div className="flex items-end gap-2 justify-start">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <BotMessageSquare className="h-5 w-5" />
                    </div>
                    <div className="max-w-[75%] rounded-lg p-3 text-sm bg-muted flex items-center">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="flex-shrink-0 border-t p-4">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Posez votre question..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={!inputValue.trim() || isLoading}>
                  <Send className="h-4 w-4" />
                  <span className="sr-only">Envoyer</span>
                </Button>
              </form>
            </div>
          </div>
        </PopoverContent>
      </Popover>
  );
}
