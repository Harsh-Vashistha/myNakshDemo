/**
 * ReactionsDisplay Component
 * Shows emoji reactions on a message
 */

import React from 'react';
import {View, Text} from 'react-native';
import {styles} from '../styles';

interface ReactionsDisplayProps {
  reactions: string[];
}

/**
 * Shows emoji reactions on a message
 * @param reactions - Array of emoji reactions
 * @returns ReactionsDisplay component
 */
export const ReactionsDisplay: React.FC<ReactionsDisplayProps> = ({
  reactions,
}) => {
  return (
    <View style={styles.reactionsContainer}>
      {reactions.map((reaction, index) => (
        <Text key={index} style={styles.reaction}>
          {reaction}
        </Text>
      ))}
    </View>
  );
};
