# MyNaksh Chat Demo

A React Native demonstration of interactive chat features for the MyNaksh astrology platform.

## Features Implemented

### Part A: Interactive Message Actions

1. **Swipe-to-Reply**
   - Swipe any message bubble to the right to reveal a reply icon
   - On release, the message springs back to original position
   - Shows "Replying to..." preview above the message input
   - Tap "Cancel" to clear the reply state

2. **Message Reactions (Long-Press)**
   - Long-press any message to show a horizontal emoji reaction bar
   - Fixed emoji set: 🙏 ✨ 🌙 🔥 💫
   - Selecting an emoji attaches it below the message bubble
   - Smooth and responsive interactions

### Part B: AI Feedback & Session Flow

1. **AI Dislike Feedback**
   - Like/Dislike toggle for AI astrologer messages
   - On dislike, animated expansion of feedback chips: Inaccurate, Too Vague, Too Long
   - Selecting a chip updates local state

2. **Session Termination & Rating**
   - "End Chat" button in the header
   - Shows full-screen overlay with 5-star rating component
   - Displays "Thank You" message
   - Alert confirms rating data capture

## Technical Implementation

### Reanimated 3 Usage
- Shared values for gesture animations (`translateX`)
- `useAnimatedStyle` for dynamic styling during swipe gestures
- `withSpring` for smooth spring-back animations
- Worklets run on UI thread for optimal performance

### Gesture Handling
- `Gesture.Pan` for swipe-to-reply functionality
- `Gesture.LongPress` for reaction bar activation
- `Gesture.Race` to handle competing gestures
- All gesture logic runs on UI thread

### State Management
- Context API for global chat state management
- Local state for UI-specific interactions (showReactions, showReplyIcon)
- Mock data initialization with provided JSON structure

### Performance Considerations
- UI thread execution for gesture worklets
- Minimal re-renders through proper state management
- Efficient FlatList rendering with reversed data for chronological display

## Setup Instructions

1. Ensure you have React Native development environment set up
2. Install dependencies: `npm install`
3. For iOS: `npm run ios`
4. For Android: `npm run android`

## Dependencies Used
- `react-native-gesture-handler`: For advanced gesture handling
- `react-native-reanimated`: For smooth animations and UI thread worklets

## Architecture Decisions

- **Context over Redux**: Used React Context API for state management as Redux was not pre-installed, providing similar functionality with less boilerplate
- **UI Thread Gestures**: All gesture logic runs on UI thread using Reanimated worklets for 60fps performance
- **Shared Values**: Leveraged Reanimated's shared values for reactive animations during gestures
- **Minimal Dependencies**: Built with only pre-installed packages to meet project constraints

## Demo Notes

This implementation demonstrates modern React Native patterns including:
- New Architecture compatibility
- Smooth micro-interactions
- Performance-optimized gesture handling
- Clean component architecture
- TypeScript for type safety

The app runs on iOS simulator and showcases all required interactions for the technical assessment.
