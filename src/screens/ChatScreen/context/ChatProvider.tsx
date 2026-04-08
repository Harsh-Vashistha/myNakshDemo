/**
 * Chat Provider Component
 * Manages chat state and provides context to children
 */

import React, {useState, ReactNode} from 'react';
import {ChatContext} from './ChatContext';
import {Message, ChatContextType} from '../types';
import {mockData} from '../mockData';
import {AI_RESPONSES} from '../constants';

interface ChatProviderProps {
  children: ReactNode;
}

/**
 * Provider component managing chat state and operations
 * @param children - React components to wrap
 * @returns Chat provider component
 */
export const ChatProvider: React.FC<ChatProviderProps> = ({children}) => {
  const [messages, setMessages] = useState<Message[]>(mockData);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);

  const buildId = (): string =>
    `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const createMessage = (
    text: string,
    sender: Message['sender'],
    type: Message['type'],
    replyTo?: string,
  ): Message => ({
    id: buildId(),
    sender,
    text,
    timestamp: Date.now(),
    type,
    replyTo,
  });

  const sendMessage = (text: string): void => {
    const normalizedText = text.trim();
    if (!normalizedText) {
      return;
    }

    const userMessage = createMessage(
      normalizedText,
      'user',
      'text',
      replyingTo?.id,
    );

    setMessages(prev => [...prev, userMessage]);
    setReplyingTo(null);

    const responseText =
      AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
    const aiMessage = createMessage(responseText, 'ai_astrologer', 'ai');

    setTimeout(() => {
      setMessages(prev => [...prev, aiMessage]);
    }, 1200);
  };

  /**
   * Replace existing reaction or add new one (single reaction per message)
   * @param messageId - Message ID to add reaction to
   * @param emoji - Emoji to set as reaction
   */
  const addReaction = (messageId: string, emoji: string): void => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              reactions: [emoji],
            }
          : msg,
      ),
    );
  };

  /**
   * Update feedback (like/dislike) and reset chip when switching to like
   * @param messageId - Message ID to update feedback for
   * @param feedback - Feedback type: 'liked' or 'disliked'
   */
  const updateFeedback = (
    messageId: string,
    feedback: 'liked' | 'disliked',
  ): void => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              feedbackType: feedback,
              hasFeedback: true,
              feedbackChip: feedback === 'liked' ? undefined : msg.feedbackChip,
            }
          : msg,
      ),
    );
  };

  /**
   * Set feedback chip for disliked message
   * @param messageId - Message ID to add chip to
   * @param chip - Chip text to set
   */
  const addFeedbackChip = (messageId: string, chip: string): void => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              feedbackChip: chip,
              feedbackType: 'disliked',
              hasFeedback: true,
            }
          : msg,
      ),
    );
  };

  const value: ChatContextType = {
    messages,
    replyingTo,
    setReplyingTo,
    addReaction,
    updateFeedback,
    addFeedbackChip,
    sendMessage,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
