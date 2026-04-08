/**
 * ReplyIcon Component
 * Icon shown when message is being swiped to reply
 */

import React from 'react';
import {View, Text} from 'react-native';
import {styles} from '../styles';

/**
 * Icon shown when message is being swiped to reply
 * @returns ReplyIcon component
 */
export const ReplyIcon: React.FC = () => {
  return (
    <View style={styles.replyIcon}>
      <Text style={styles.replyIconText}>⟲</Text>
    </View>
  );
};
