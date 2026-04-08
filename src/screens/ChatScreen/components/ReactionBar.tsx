/**
 * ReactionBar Component
 * Horizontal emoji reaction bar with close button
 */

import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {REACTION_EMOJIS} from '../constants';
import {styles} from '../styles';

interface ReactionBarProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

/**
 * Horizontal emoji reaction bar
 * @param onSelect - Callback when emoji is selected
 * @param onClose - Callback when close button is pressed
 * @returns ReactionBar component
 */
export const ReactionBar: React.FC<ReactionBarProps> = ({
  onSelect,
  onClose,
}) => {
  return (
    <View style={styles.reactionBar}>
      {REACTION_EMOJIS.map(emoji => (
        <TouchableOpacity
          key={emoji}
          onPress={() => onSelect(emoji)}
          style={styles.reactionButton}>
          <Text style={styles.reactionEmoji}>{emoji}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity onPress={onClose} style={styles.closeButton}>
        <Text>✕</Text>
      </TouchableOpacity>
    </View>
  );
};
