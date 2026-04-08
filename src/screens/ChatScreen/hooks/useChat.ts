/**
 * Custom hook for Chat Context
 * Provides access to chat state and operations
 */

import {useContext} from 'react';
import {ChatContext} from '../context/ChatContext';
import {ChatContextType} from '../types';

/**
 * Custom hook to use Chat context with built-in error handling
 * @throws Error if used outside ChatProvider
 * @returns Chat context value
 */
export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};
