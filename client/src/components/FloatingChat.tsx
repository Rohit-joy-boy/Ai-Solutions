import { useState } from 'react';
import { MessageCircle, X, Minimize2 } from 'lucide-react';
import { AIChatBox, type Message } from './AIChatBox';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const chatMutation = trpc.chat.send.useMutation({
    onSuccess: (response) => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response.content
      }]);
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to get response');
      // Remove the loading message on error
      setMessages(prev => prev.slice(0, -1));
    }
  });

  const handleSend = (content: string) => {
    const userMessage: Message = { role: 'user', content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    
    chatMutation.mutate({ messages: newMessages });
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 size-14 rounded-full bg-gradient-to-br from-primary to-primary/80 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
          aria-label="Open chat"
        >
          <MessageCircle className="size-6 group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 size-3 bg-green-500 rounded-full border-2 border-white"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={cn(
            "fixed bottom-6 right-6 z-50 w-[400px] shadow-2xl rounded-2xl overflow-hidden bg-white border border-slate-200 transition-all duration-300",
            isMinimized ? "h-[60px]" : "h-[600px]"
          )}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <MessageCircle className="size-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">AI Assistant</h3>
                <p className="text-xs text-white/80">Online now</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={toggleMinimize}
                className="size-8 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center"
                aria-label={isMinimized ? "Maximize" : "Minimize"}
              >
                <Minimize2 className="size-4" />
              </button>
              <button
                onClick={handleClose}
                className="size-8 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Chat Content */}
          {!isMinimized && (
            <AIChatBox
              messages={messages}
              onSendMessage={handleSend}
              isLoading={chatMutation.isPending}
              placeholder="Ask me anything..."
              className="border-0 rounded-none shadow-none"
              height="calc(600px - 60px)"
              emptyStateMessage="Hi! I'm your AI assistant. How can I help you today?"
              suggestedPrompts={[
                "What services do you offer?",
                "Tell me about AI virtual assistants",
                "How can I get started?",
                "What makes AI-Solution different?"
              ]}
            />
          )}
        </div>
      )}
    </>
  );
}
