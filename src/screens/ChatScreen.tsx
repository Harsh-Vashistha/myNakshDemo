import React, {useState, useContext, createContext} from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  FadeIn,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';

const {width} = Dimensions.get('window');

export interface Message {
  id: string;
  sender: 'system' | 'user' | 'ai_astrologer' | 'human_astrologer';
  text: string;
  timestamp: number;
  type: 'event' | 'text' | 'ai' | 'human';
  hasFeedback?: boolean;
  feedbackType?: 'liked' | 'disliked';
  feedbackChip?: string;
  replyTo?: string;
  reactions?: string[];
}

const mockData: Message[] = [
  {
    id: '1',
    sender: 'system',
    text: 'Your session with Astrologer Vikram has started.',
    timestamp: 1734681480000,
    type: 'event',
  },
  {
    id: '2',
    sender: 'user',
    text: 'Namaste. I am feeling very anxious about my current job. Can you look at my chart?',
    timestamp: 1734681600000,
    type: 'text',
  },
  {
    id: '3',
    sender: 'ai_astrologer',
    text: 'Namaste! I am analyzing your birth details. Currently, you are running through Shani Mahadasha. This often brings pressure but builds resilience.',
    timestamp: 1734681660000,
    type: 'ai',
    hasFeedback: true,
    feedbackType: 'liked',
  },
  {
    id: '4',
    sender: 'human_astrologer',
    text: 'I see the same. Look at your 6th house; Saturn is transiting there. This is why you feel the workload is heavy.',
    timestamp: 1734681720000,
    type: 'human',
  },
  {
    id: '5',
    sender: 'user',
    text: 'Is there any remedy for this? I find it hard to focus.',
    timestamp: 1734681780000,
    type: 'text',
    replyTo: '4',
  },
  {
    id: '6',
    sender: 'ai_astrologer',
    text: 'I suggest chanting the Shani Mantra 108 times on Saturdays. Would you like the specific mantra text?',
    timestamp: 1734681840000,
    type: 'ai',
    hasFeedback: false,
  },
];

interface ChatContextType {
  messages: Message[];
  replyingTo: Message | null;
  setReplyingTo: (message: Message | null) => void;
  addReaction: (messageId: string, emoji: string) => void;
  updateFeedback: (messageId: string, feedback: 'liked' | 'disliked') => void;
  addFeedbackChip: (messageId: string, chip: string) => void;
}

const ChatContext = createContext<ChatContextType | null>(null);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

const ChatProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [messages, setMessages] = useState<Message[]>(mockData);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);

  const addReaction = (messageId: string, emoji: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              reactions: [emoji],
            }
          : msg,
      ),
    );
  };

  const updateFeedback = (messageId: string, feedback: 'liked' | 'disliked') => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              feedbackType: feedback,
              hasFeedback: true,
              feedbackChip: feedback === 'liked' ? undefined : msg.feedbackChip,
            }
          : msg,
      ),
    );
  };

  const addFeedbackChip = (messageId: string, chip: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              feedbackChip: chip,
              feedbackType: 'disliked',
              hasFeedback: true,
            }
          : msg,
      ),
    );
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        replyingTo,
        setReplyingTo,
        addReaction,
        updateFeedback,
        addFeedbackChip,
      }}>
      {children}
    </ChatContext.Provider>
  );
};

const ChatScreen: React.FC = () => {
  const [showEndChat, setShowEndChat] = useState(false);
  const [rating, setRating] = useState(0);

  const handleEndChat = () => {
    setShowEndChat(true);
  };

  const handleRatingSubmit = () => {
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

const MessageList: React.FC = () => {
  const {messages} = useChat();

  return (
    <FlatList
      data={[...messages].reverse()}
      keyExtractor={item => item.id}
      renderItem={({item}) => <MessageBubble message={item} />}
      style={styles.messageList}
    />
  );
};

const MessageBubble: React.FC<{message: Message}> = ({message}) => {
  const {addReaction, updateFeedback, addFeedbackChip, setReplyingTo} = useChat();
  const [showReactions, setShowReactions] = useState(false);
  const [reactionTimeout, setReactionTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [showReplyIcon, setShowReplyIcon] = useState(false);
  const translateX = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .failOffsetY([-30, 30]) // Fail if vertical movement exceeds 30px (allow scrolling)
    .onUpdate(event => {
      // Only respond to horizontal swipes
      if (Math.abs(event.translationY) < 20) {
        translateX.value = Math.max(0, event.translationX);
        if (event.translationX > 50) {
          runOnJS(setShowReplyIcon)(true);
        } else {
          runOnJS(setShowReplyIcon)(false);
        }
      }
    })
    .onEnd(event => {
      if (translateX.value > 50 && Math.abs(event.translationY) < 20) {
        // Trigger reply only if it was a horizontal swipe
        runOnJS(setReplyingTo)(message);
      }
      translateX.value = withSpring(0);
      runOnJS(setShowReplyIcon)(false);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}],
  }));

  const longPressGesture = Gesture.LongPress()
    .onStart(() => {
      runOnJS(setShowReactions)(true);
      // Auto-close after 3 seconds
      const timeout = setTimeout(() => {
        runOnJS(setShowReactions)(false);
      }, 3000);
      runOnJS(setReactionTimeout)(timeout);
    })
    .minDuration(300);

  const composedGesture = Gesture.Race(panGesture, longPressGesture);

  const isUser = message.sender === 'user';

  return (
    <View style={[styles.messageContainer, isUser && styles.userMessage]}>
      <View style={styles.swipeContainer}>
        {showReplyIcon && (
          <View style={styles.replyIcon}>
            <Text style={styles.replyIconText}>⟲</Text>
          </View>
        )}
        <GestureDetector gesture={composedGesture}>
          <Animated.View style={[styles.messageBubble, animatedStyle]}>
            <Text style={styles.messageText}>{message.text}</Text>
          </Animated.View>
        </GestureDetector>
        {message.reactions && message.reactions.length > 0 && (
          <View style={styles.reactionsContainer}>
            {message.reactions.map((reaction, index) => (
              <Text key={index} style={styles.reaction}>
                {reaction}
              </Text>
            ))}
          </View>
        )}
      </View>
      {showReactions && (
        <Animated.View
          entering={FadeIn.duration(200).springify()}
          style={[
            styles.reactionPopup,
            isUser ? styles.reactionPopupRight : styles.reactionPopupLeft,
          ]}
        >
          <ReactionBar
            onSelect={emoji => {
              if (reactionTimeout) {
                clearTimeout(reactionTimeout);
              }
              addReaction(message.id, emoji);
              runOnJS(setShowReactions)(false);
              runOnJS(setReactionTimeout)(null);
            }}
            onClose={() => {
              if (reactionTimeout) {
                clearTimeout(reactionTimeout);
              }
              runOnJS(setShowReactions)(false);
              runOnJS(setReactionTimeout)(null);
            }}
          />
        </Animated.View>
      )}
      {message.sender === 'ai_astrologer' && (
        <AIFeedback
          message={message}
          onFeedbackChange={feedback => updateFeedback(message.id, feedback)}
          onChipSelect={chip => addFeedbackChip(message.id, chip)}
        />
      )}
    </View>
  );
};

const ReactionBar: React.FC<{
  onSelect: (emoji: string) => void;
  onClose: () => void;
}> = ({onSelect, onClose}) => {
  const emojis = ['🙏', '✨', '🌙', '🔥', '💫'];

  return (
    <View style={styles.reactionBar}>
      {emojis.map(emoji => (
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

const AIFeedback: React.FC<{
  message: Message;
  onFeedbackChange: (feedback: 'liked' | 'disliked') => void;
  onChipSelect: (chip: string) => void;
}> = ({message, onFeedbackChange, onChipSelect}) => {
  const chips = ['Inaccurate', 'Too Vague', 'Too Long'];

  return (
    <View style={styles.feedbackContainer}>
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
      {message.feedbackType === 'disliked' && (
        <Animated.View entering={FadeIn.duration(150)} style={styles.chipsContainer}>
          {chips.map(chip => (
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

const MessageInput: React.FC = () => {
  const {replyingTo, setReplyingTo} = useChat();
  const [text, setText] = useState('');

  return (
    <View style={styles.inputContainer}>
      {replyingTo && (
        <View style={styles.replyPreview}>
          <Text>Replying to: {replyingTo.text.slice(0, 50)}...</Text>
          <TouchableOpacity onPress={() => setReplyingTo(null)}>
            <Text>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          value={text}
          onChangeText={setText}
          placeholder="Type your message..."
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const EndChatOverlay: React.FC<{
  rating: number;
  setRating: (rating: number) => void;
  onSubmit: () => void;
  onClose: () => void;
}> = ({rating, setRating, onSubmit, onClose}) => {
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
              <Text style={[styles.starText, rating >= star && styles.activeStar]}>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  endChatButton: {
    color: '#007AFF',
    fontSize: 16,
  },
  messageList: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  userMessage: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 16,
    maxWidth: width * 0.8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
  },
  reactions: {
    flexDirection: 'row',
    marginTop: 4,
  },
  reactionsContainer: {
    flexDirection: 'row',
    marginTop: 4,
    marginLeft: 12,
  },
  reaction: {
    fontSize: 16,
    marginRight: 4,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  reactionBar: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  reactionButton: {
    padding: 8,
  },
  reactionEmoji: {
    fontSize: 24,
  },
  closeButton: {
    padding: 8,
  },
  feedbackContainer: {
    marginTop: 4,
  },
  feedbackButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  feedbackButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
  },
  feedbackButtonText: {
    fontSize: 14,
    color: '#333',
  },
  activeFeedback: {
    backgroundColor: '#007AFF',
  },
  activeChip: {
    backgroundColor: '#007AFF',
  },
  activeChipText: {
    color: '#fff',
  },
  chipsWrapper: {
    minHeight: 0, // Ensures stable layout
  },
  chipsContainer: {
    marginTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    margin: 2,
  },
  chipText: {
    fontSize: 14,
  },
  inputContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  replyPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    width: width * 0.8,
  },
  thankYouText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: 'row',
    marginVertical: 16,
  },
  star: {
    marginHorizontal: 4,
  },
  starText: {
    fontSize: 32,
    color: '#ddd',
  },
  activeStar: {
    color: '#FFD700',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  closeOverlayButton: {
    marginTop: 8,
  },
  swipeContainer: {
    position: 'relative',
  },
  replyIcon: {
    position: 'absolute',
    left: -35,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    width: 35,
    zIndex: 1,
  },
  replyIconText: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  reactionPopup: {
    position: 'absolute',
    top: -70,
    zIndex: 1000,
    width: 'auto',
  },
  reactionPopupLeft: {
    left: 0,
  },
  reactionPopupRight: {
    right: 0,
  },
});

export default ChatScreen;
