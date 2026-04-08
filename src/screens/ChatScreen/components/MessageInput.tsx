/**
 * MessageInput Component
 * Text input field with reply preview
 */

import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Text} from 'react-native';
import {useChat} from '../hooks/useChat';
import {styles} from '../styles';

/**
 * Text input field with reply preview
 * @returns MessageInput component
 */
export const MessageInput: React.FC = () => {
  const {replyingTo, setReplyingTo, sendMessage} = useChat();
  const [text, setText] = useState('');

  const handleSend = (): void => {
    const normalizedText = text.trim();
    if (!normalizedText) {
      return;
    }

    sendMessage(normalizedText);
    setText('');
  };

  return (
    <View style={styles.inputContainer}>
      {/* Reply Preview */}
      {replyingTo && (
        <View style={styles.replyPreview}>
          <Text>Replying to: {replyingTo.text.slice(0, 50)}...</Text>
          <TouchableOpacity onPress={() => setReplyingTo(null)}>
            <Text>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Input Row */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          value={text}
          onChangeText={setText}
          placeholder="Type your message..."
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
