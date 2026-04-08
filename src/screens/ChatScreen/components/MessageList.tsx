/**
 * MessageList Component
 * Displays list of messages using FlatList for performance
 */

import React, {useEffect, useRef} from 'react';
import {FlatList} from 'react-native';
import {useChat} from '../hooks/useChat';
import {Message} from '../types';
import {MessageBubble} from './MessageBubble';
import {styles} from '../styles';

/**
 * List of messages using FlatList for performance
 * @returns MessageList component
 */
export const MessageList: React.FC = () => {
  const {messages} = useChat();
  const flatListRef = useRef<FlatList<Message> | null>(null);

  useEffect(() => {
    if (messages.length > 0) {
      flatListRef.current?.scrollToEnd({animated: true});
    }
  }, [messages.length]);

  return (
    <FlatList
      ref={flatListRef}
      data={messages}
      keyExtractor={item => item.id}
      renderItem={({item}) => <MessageBubble message={item} />}
      style={styles.messageList}
      contentContainerStyle={{paddingBottom: 80}}
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={() => {
        if (messages.length > 0) {
          flatListRef.current?.scrollToEnd({animated: true});
        }
      }}
    />
  );
};
