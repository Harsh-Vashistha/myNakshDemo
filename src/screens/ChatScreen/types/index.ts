/**
 * Type definitions for Chat Screen
 * Contains all TypeScript interfaces and types
 */

export interface Message {
  id: string;
  sender: 'system' | 'user' | 'ai_astrologer' | 'human_astrologer';
  text: string;
  timestamp: number;
  type: 'event' | 'text' | 'ai' | 'human';
  hasFeedback?: boolean;
  feedbackType?: 'liked' | 'disliked';
  feedbackChip?: string;
  replyTo?: string;
  reactions?: string[];
}

export interface ChatContextType {
  messages: Message[];
  replyingTo: Message | null;
  setReplyingTo: (message: Message | null) => void;
  addReaction: (messageId: string, emoji: string) => void;
  updateFeedback: (messageId: string, feedback: 'liked' | 'disliked') => void;
  addFeedbackChip: (messageId: string, chip: string) => void;
  sendMessage: (text: string) => void;
}
