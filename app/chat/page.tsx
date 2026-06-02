'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers';
import { AuthGuard } from '@/components/AuthGuard';
import { ChatMessage } from '@/components/ChatMessage';
import { Loader, Send, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { ChatMessage as ChatMessageType } from '@/lib/types';

function ChatContent() {
  const router = useRouter();
  const { currentUser, userProfile } = useAuth();
  const [messages, setMessages] = useState<(ChatMessageType & { isUser: boolean })[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [topic, setTopic] = useState('general');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!currentUser || !userProfile) {
    return null;
  }

  // Check if user has credits
  if (userProfile.credits <= 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-8 text-center">
          <AlertCircle className="mx-auto mb-4 text-red-600" size={48} />
          <h2 className="text-2xl font-bold text-red-900 dark:text-red-100 mb-2">No Credits Available</h2>
          <p className="text-red-700 dark:text-red-200 mb-6">You need at least 1 credit to send a message.</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push('/game')}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Play Game
            </button>
            <button
              onClick={() => router.push('/store')}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Buy Credits
            </button>
          </div>
        </div>
      </div>
    );
  }

  async function handleSendMessage() {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.uid,
          message: userMessage,
          topic,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 402) {
          toast.error('Insufficient credits');
          router.push('/store');
        } else {
          toast.error(data.error || 'Failed to send message');
        }
        return;
      }

      // Add messages to display
      setMessages(prev => [
        ...prev,
        { 
          id: data.messageId, 
          userId: currentUser.uid,
          message: data.message,
          response: data.response,
          costInCredits: data.costInCredits,
          timestamp: data.timestamp,
          topic,
          isUser: true 
        },
        {
          id: `ai_${data.messageId}`,
          userId: 'ai',
          message: data.response,
          response: data.response,
          costInCredits: 0,
          timestamp: new Date().toISOString(),
          topic,
          isUser: false
        }
      ]);

      toast.success(`Message sent! ${data.remainingCredits} credits remaining`);
    } catch (error) {
      console.error('[chat] Error:', error);
      toast.error('Failed to send message');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col h-[calc(100vh-140px)]">
      {/* Chat Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Chat with AI</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Cost: 1 credit per message | Balance: <span className="font-semibold text-purple-600">{userProfile.credits}</span> credits
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto mb-6 space-y-4 bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <p className="text-lg font-medium mb-2">Start a conversation</p>
              <p className="text-sm">Ask me anything and I&apos;ll help you!</p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage 
            key={msg.id} 
            message={msg} 
            isUser={msg.isUser}
          />
        ))}

        {isLoading && (
          <div className="flex items-center justify-start gap-2">
            <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-3">
              <Loader className="animate-spin text-purple-600" size={20} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="space-y-3">
        {/* Topic Selector */}
        <div className="flex gap-2 flex-wrap">
          {['general', 'technology', 'productivity', 'learning', 'motivation'].map(t => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                topic === t
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Message Input */}
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
            placeholder="Type your message here... (max 100 words)"
            maxLength={500}
            disabled={isLoading}
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 disabled:opacity-50"
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Send size={20} />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          Word count: {input.trim().split(/\s+/).filter(Boolean).length}/100
        </p>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <AuthGuard>
      <ChatContent />
    </AuthGuard>
  );
}
