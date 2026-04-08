/**
 * EndChatOverlay Component
 * Modal overlay for session rating
 */

import React from 'react';
import {View, TouchableOpacity, Text, Dimensions} from 'react-native';
import {styles} from '../styles';

interface EndChatOverlayProps {
  rating: number;
  setRating: (rating: number) => void;
  onSubmit: () => void;
  onClose: () => void;
}

/**
 * Modal overlay for session rating
 * @param rating - Current rating value
 * @param setRating - Callback to set rating
 * @param onSubmit - Callback when submit is pressed
 * @param onClose - Callback when close is pressed
 * @returns EndChatOverlay component
 */
export const EndChatOverlay: React.FC<EndChatOverlayProps> = ({
  rating,
  setRating,
  onSubmit,
  onClose,
}) => {
  return (
    <View style={styles.overlay}>
      <View style={styles.overlayContent}>
        <Text style={styles.thankYouText}>Thank You!</Text>
        <Text>Please rate your session:</Text>
        <View style={styles.ratingContainer}>
          {[1, 2, 3, 4, 5].map(star => (
            <TouchableOpacity
              key={star}
              onPress={() => setRating(star)}
              style={styles.star}>
              <Text
                style={[
                  styles.starText,
                  rating >= star && styles.activeStar,
                ]}>
                ★
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity onPress={onSubmit} style={styles.submitButton}>
          <Text>Submit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onClose} style={styles.closeOverlayButton}>
          <Text>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
