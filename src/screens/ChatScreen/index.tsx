/**
 * Chat Screen
 * Main screen component for the chat interface
 * Combines all sub-components and manages overall layout
 */

import React, {useState} from 'react';
import {View, Text, TouchableOpacity, SafeAreaView, Alert} from 'react-native';
import {ChatProvider} from './context/ChatProvider';
import {
  MessageList,
  MessageInput,
  EndChatOverlay,
} from './components';
import {styles} from './styles';

/**
 * Main chat screen component
 * @returns ChatScreen component
 */
const ChatScreen: React.FC = () => {
  const [showEndChat, setShowEndChat] = useState(false);
  const [rating, setRating] = useState(0);

  /**
   * Handle end chat button press
   */
  const handleEndChat = (): void => {
    setShowEndChat(true);
  };

  /**
   * Handle rating submission
   */
  const handleRatingSubmit = (): void => {
    Alert.alert('Thank you!', 'Your rating has been recorded.', [
      {text: 'OK', onPress: () => setShowEndChat(false)},
    ]);
  };

  return (
    <ChatProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Astrologer Vikram</Text>
          <TouchableOpacity onPress={handleEndChat}>
            <Text style={styles.endChatButton}>End Chat</Text>
          </TouchableOpacity>
        </View>
        <MessageList />
        <MessageInput />
        {showEndChat && (
          <EndChatOverlay
            rating={rating}
            setRating={setRating}
            onSubmit={handleRatingSubmit}
            onClose={() => setShowEndChat(false)}
          />
        )}
      </SafeAreaView>
    </ChatProvider>
  );
};

export default ChatScreen;
