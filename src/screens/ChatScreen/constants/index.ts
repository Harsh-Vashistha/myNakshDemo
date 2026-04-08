/**
 * Constants for Chat Screen
 * Contains configuration values, thresholds, and color palette
 */

export const REACTION_EMOJIS = ['🙏', '✨', '🌙', '🔥', '💫'] as const;

export const FEEDBACK_CHIPS = ['Inaccurate', 'Too Vague', 'Too Long'] as const;

export const AI_RESPONSES = [
  'I have noted your message and I am checking your chart for details.',
  'Your current planetary transits show potential for positive change.',
  'I can see a strong influence from Jupiter that may help with your question.',
  'This advice is based on your current energy and astrology timing.',
  'Please hold on while I review your horoscope and give you a precise answer.',
] as const;

export const GESTURE_THRESHOLDS = {
  PAN_ACTIVATION: 50,
  VERTICAL_TOLERANCE: 20,
  VERTICAL_FAIL: 30,
  LONG_PRESS_DURATION: 300,
  REACTION_AUTO_CLOSE_DELAY: 3000,
} as const;

export const ANIMATION_DURATIONS = {
  REACTION_POPUP: 200,
  FEEDBACK_CHIPS: 150,
} as const;

export const COLORS = {
  PRIMARY: '#007AFF',
  BACKGROUND: '#f5f5f5',
  WHITE: '#fff',
  BORDER: '#e0e0e0',
  LIGHT_GRAY: '#f0f0f0',
  DARK_GRAY: '#333',
  LIGHT_BORDER: '#ddd',
  GOLD: '#FFD700',
} as const;
