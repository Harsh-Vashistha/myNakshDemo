/**
 * MessageBubble Component
 * Individual message bubble with swipe-to-reply and long-press reactions
 */

import React, {useState, useEffect, useRef} from 'react';
import {View} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  FadeIn,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useChat} from '../hooks/useChat';
import {Message} from '../types';
import {
  GESTURE_THRESHOLDS,
  ANIMATION_DURATIONS,
} from '../constants';
import {ReactionBar} from './ReactionBar';
import {AIFeedback} from './AIFeedback';
import {ReplyIcon} from './ReplyIcon';
import {ReactionsDisplay} from './ReactionsDisplay';
import {styles} from '../styles';

interface MessageBubbleProps {
  message: Message;
}

/**
 * Individual message bubble with:
 * - Swipe to reply gesture
 * - Long-press for reactions
 * - AI feedback (like/dislike + chips)
 */
export const MessageBubble: React.FC<MessageBubbleProps> = ({message}) => {
  const {
    messages,
    addReaction,
    updateFeedback,
    addFeedbackChip,
    setReplyingTo,
  } = useChat();

  // State
  const [showReactions, setShowReactions] = useState(false);
  const [showReplyIcon, setShowReplyIcon] = useState(false);
  const reactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const repliedMessage = message.replyTo
    ? messages.find(msg => msg.id === message.replyTo)
    : undefined;

  // Animations
  const translateX = useSharedValue(0);

  // ========================================================================
  // PAN GESTURE (SWIPE TO REPLY)
  // ========================================================================

  const panGesture = Gesture.Pan()
    .failOffsetY([
      -GESTURE_THRESHOLDS.VERTICAL_FAIL,
      GESTURE_THRESHOLDS.VERTICAL_FAIL,
    ])
    .onUpdate(event => {
      if (
        Math.abs(event.translationY) < GESTURE_THRESHOLDS.VERTICAL_TOLERANCE
      ) {
        translateX.value = Math.max(0, event.translationX);
        if (event.translationX > GESTURE_THRESHOLDS.PAN_ACTIVATION) {
          runOnJS(setShowReplyIcon)(true);
        } else {
          runOnJS(setShowReplyIcon)(false);
        }
      }
    })
    .onEnd(event => {
      if (
        translateX.value > GESTURE_THRESHOLDS.PAN_ACTIVATION &&
        Math.abs(event.translationY) < GESTURE_THRESHOLDS.VERTICAL_TOLERANCE
      ) {
        runOnJS(setReplyingTo)(message);
      }
      translateX.value = withSpring(0);
      runOnJS(setShowReplyIcon)(false);
    });

  // ========================================================================
  // LONG PRESS GESTURE (REACTIONS)
  // ========================================================================

  const clearReactionTimeout = () => {
    if (reactionTimeoutRef.current) {
      clearTimeout(reactionTimeoutRef.current);
      reactionTimeoutRef.current = null;
    }
  };

  const handleLongPressStart = () => {
    setShowReactions(true);
    clearReactionTimeout();

    reactionTimeoutRef.current = setTimeout(() => {
      setShowReactions(false);
      reactionTimeoutRef.current = null;
    }, GESTURE_THRESHOLDS.REACTION_AUTO_CLOSE_DELAY);
  };

  useEffect(() => {
    return () => {
      clearReactionTimeout();
    };
  }, []);

  const longPressGesture = Gesture.LongPress()
    .onStart(() => {
      runOnJS(handleLongPressStart)();
    })
    .minDuration(GESTURE_THRESHOLDS.LONG_PRESS_DURATION);

  const composedGesture = Gesture.Race(panGesture, longPressGesture);

  // ========================================================================
  // ANIMATED STYLES
  // ========================================================================

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
  }));

  // ========================================================================
  // COMPUTED VALUES
  // ========================================================================

  const isUser = message.sender === 'user';

  // ========================================================================
  // RENDER
  // ========================================================================

  return (
    <View
      style={[
        styles.messageContainer,
        isUser && styles.userMessage,
      ]}>
      <View style={styles.swipeContainer}>
        {/* Reply Icon */}
        {showReplyIcon && <ReplyIcon />}

        {/* Message Bubble */}
        <GestureDetector gesture={composedGesture}>
          <Animated.View style={[styles.messageBubble, animatedStyle]}>
            {repliedMessage && (
              <View style={styles.replyReference}>
                <Animated.Text style={styles.replyReferenceSender}>
                  {repliedMessage.sender === 'user' ? 'You' : 'Astrologer'}
                </Animated.Text>
                <Animated.Text
                  style={styles.replyReferenceText}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {repliedMessage.text}
                </Animated.Text>
              </View>
            )}
            <Animated.Text style={styles.messageText}>
              {message.text}
            </Animated.Text>
          </Animated.View>
        </GestureDetector>

        {/* Reactions Display */}
        {message.reactions && message.reactions.length > 0 && (
          <ReactionsDisplay reactions={message.reactions} />
        )}
      </View>

      {/* Reaction Popup */}
      {showReactions && (
        <Animated.View
          entering={FadeIn.duration(
            ANIMATION_DURATIONS.REACTION_POPUP,
          ).springify()}
          style={[
            styles.reactionPopup,
            isUser ? styles.reactionPopupRight : styles.reactionPopupLeft,
          ]}>
          <ReactionBar
            onSelect={(emoji: string) => {
              clearReactionTimeout();
              addReaction(message.id, emoji);
              setShowReactions(false);
            }}
            onClose={() => {
              clearReactionTimeout();
              setShowReactions(false);
            }}
          />
        </Animated.View>
      )}

      {/* AI Feedback (Like/Dislike + Chips) */}
      {message.sender === 'ai_astrologer' && (
        <AIFeedback
          message={message}
          hideFeedbackChips={showReactions}
          onFeedbackChange={(feedback: 'liked' | 'disliked') => updateFeedback(message.id, feedback)}
          onChipSelect={(chip: string) => addFeedbackChip(message.id, chip)}
        />
      )}
    </View>
  );
};
