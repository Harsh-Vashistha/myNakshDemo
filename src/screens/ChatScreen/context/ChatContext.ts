/**
 * Chat Context Definition
 * Creates and exports the chat context
 */

import {createContext} from 'react';
import {ChatContextType} from '../types';

export const ChatContext = createContext<ChatContextType | null>(null);
