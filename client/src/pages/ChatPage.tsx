import { useState } from 'react';
import { AIChatBox, type Message } from '@/components/AIChatBox';
import { PageHeader } from '@/components/SiteLayout';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export default function ChatPage() {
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
      setMessages(prev => prev.slice(0, -1));
    }
  });

  const handleSend = (content: string) => {
    const userMessage: Message = { role: 'user', content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    
    chatMutation.mutate({ messages: newMessages });
  };

  return (
    <>
      <PageHeader
        label="AI Assistant"
        title="Chat with our AI"
        description="Ask questions about our services, AI technology, or software development. Our AI assistant is here to help."
      />

      <section className="container py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <AIChatBox
            messages={messages}
            onSendMessage={handleSend}
            isLoading={chatMutation.isPending}
            placeholder="Ask me anything about AI-Solution..."
            height="calc(100vh - 400px)"
            emptyStateMessage="Hi! I'm your AI assistant. How can I help you today?"
            suggestedPrompts={[
              "What services do you offer?",
              "Tell me about AI virtual assistants",
              "How does your prototyping process work?",
              "What makes AI-Solution different?",
              "Can you help with full-stack development?",
              "What industries do you work with?"
            ]}
          />
        </div>
      </section>
    </>
  );
}
