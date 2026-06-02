'use client';

import { ChatMessage as ChatMessageType } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

interface ChatMessageProps {
  message: ChatMessageType;
  isUser: boolean;
}

export function ChatMessage({ message, isUser }: ChatMessageProps) {
  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return 'just now';
    }
  };

  return (
    <div className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
          isUser
            ? 'bg-purple-600 text-white rounded-br-none'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.message}</p>
        {!isUser && (
          <div className="mt-2 text-xs opacity-75">
            <p className="font-semibold mb-1">Response:</p>
            <p>{message.response}</p>
          </div>
        )}
        <p className={`text-xs mt-2 ${isUser ? 'text-purple-100' : 'text-gray-600 dark:text-gray-400'}`}>
          {formatDate(message.timestamp)}
        </p>
        {!isUser && (
          <p className={`text-xs mt-1 font-medium ${isUser ? 'text-purple-100' : 'text-gray-600 dark:text-gray-400'}`}>
            Cost: {message.costInCredits} credit
          </p>
        )}
      </div>
    </div>
  );
}
