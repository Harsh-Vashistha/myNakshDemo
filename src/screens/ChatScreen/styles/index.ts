/**
 * Styles for Chat Screen
 * Centralized StyleSheet definitions
 */

import {StyleSheet, Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

export const styles = StyleSheet.create({
  // ========================================================================
  // CONTAINER & LAYOUT
  // ========================================================================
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

  // ========================================================================
  // MESSAGE LIST
  // ========================================================================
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
  swipeContainer: {
    position: 'relative',
  },

  // ========================================================================
  // MESSAGE BUBBLE
  // ========================================================================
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

  // ========================================================================
  // REACTIONS
  // ========================================================================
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

  // ========================================================================
  // REPLY GESTURE
  // ========================================================================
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
  replyReference: {
    backgroundColor: '#f1f3f5',
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
    padding: 8,
    marginBottom: 8,
    borderRadius: 12,
  },
  replyReferenceSender: {
    fontWeight: '700',
    marginBottom: 4,
    color: '#333',
  },
  replyReferenceText: {
    fontSize: 14,
    color: '#555',
  },

  // ========================================================================
  // AI FEEDBACK
  // ========================================================================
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
  activeChip: {
    backgroundColor: '#007AFF',
  },
  activeChipText: {
    color: '#fff',
  },

  // ========================================================================
  // MESSAGE INPUT
  // ========================================================================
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
    paddingRight: 16,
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

  // ========================================================================
  // MODAL & OVERLAY
  // ========================================================================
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
});
