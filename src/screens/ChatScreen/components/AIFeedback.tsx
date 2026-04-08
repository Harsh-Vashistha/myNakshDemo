/**
 * AIFeedback Component
 * Compact like/dislike feedback with animated chip expansion
 */

import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import Animated, {FadeIn} from 'react-native-reanimated';
import {Message} from '../types';
import {FEEDBACK_CHIPS, ANIMATION_DURATIONS} from '../constants';
import {styles} from '../styles';

interface AIFeedbackProps {
  message: Message;
  hideFeedbackChips?: boolean;
  onFeedbackChange: (feedback: 'liked' | 'disliked') => void;
  onChipSelect: (chip: string) => void;
}

/**
 * Compact like/dislike feedback with animated chip expansion
 * @param message - Message object
 * @param hideFeedbackChips - Hides chips when true
 * @param onFeedbackChange - Callback when feedback is changed
 * @param onChipSelect - Callback when feedback chip is selected
 * @returns AIFeedback component
 */
export const AIFeedback: React.FC<AIFeedbackProps> = ({
  message,
  hideFeedbackChips = false,
  onFeedbackChange,
  onChipSelect,
}) => {
  const shouldShowChips =
    message.feedbackType === 'disliked' && !hideFeedbackChips;

  return (
    <View style={styles.feedbackContainer}>
      {/* Like/Dislike Buttons */}
      <View style={styles.feedbackButtons}>
        <TouchableOpacity
          onPress={() => onFeedbackChange('liked')}
          style={[
            styles.feedbackButton,
            message.feedbackType === 'liked' && styles.activeFeedback,
          ]}>
          <Text style={styles.feedbackButtonText}>Like</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onFeedbackChange('disliked')}
          style={[
            styles.feedbackButton,
            message.feedbackType === 'disliked' && styles.activeFeedback,
          ]}>
          <Text style={styles.feedbackButtonText}>Dislike</Text>
        </TouchableOpacity>
      </View>

      {/* Feedback Chips (appear when Dislike is selected and not hidden by reactions) */}
      {shouldShowChips && (
        <Animated.View
          entering={FadeIn.duration(ANIMATION_DURATIONS.FEEDBACK_CHIPS)}
          style={styles.chipsContainer}>
          {FEEDBACK_CHIPS.map(chip => (
            <TouchableOpacity
              key={chip}
              onPress={() => onChipSelect(chip)}
              style={[
                styles.chip,
                message.feedbackChip === chip && styles.activeChip,
              ]}>
              <Text
                style={[
                  styles.chipText,
                  message.feedbackChip === chip && styles.activeChipText,
                ]}>
                {chip}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>
      )}
    </View>
  );
};
