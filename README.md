# MyNaksh Chat Demo

A React Native chat demo for the MyNaksh astrology platform.

## Steps to run the app

1. Install dependencies:
   - `npm install`
2. Start the Metro bundler:
   - `npm start`
3. Run on iOS:
   - `npm run ios`
4. Run on Android:
   - `npm run android`

> If the app fails to load after native changes, clean caches and rebuild:
> - `npx react-native start --reset-cache`
> - `cd ios && npx pod-install`
> - `rm -rf ios/build android/app/build`

## Brief explanation

### How Reanimated 3 was used
- `react-native-reanimated` powers the chat animations and gesture motion.
- `useSharedValue` stores animation state such as horizontal swipe translation.
- `useAnimatedStyle` maps shared values to visual transforms.
- `withSpring` animates swipe release smoothly back to the original position.
- `FadeIn` is used for reaction popup and feedback chips so they animate in naturally.
- `runOnJS` bridges gesture worklets to React state updates safely.

### Gesture handling approach
- `Gesture.Pan` handles swipe-to-reply with horizontal movement.
- `Gesture.LongPress` opens the emoji reaction bar on press and hold.
- `Gesture.Race` combines pan and long-press so the app can detect whichever gesture happens first.
- Gesture failures are controlled with `failOffsetY(...)` to avoid accidental vertical scroll interference.
- The message bubble movement and reply indicator are updated while the gesture is active, then reset on release.

### State management choice
- The app uses the React **Context API** for global chat state.
- Context stores messages, current reply target, and chat operations such as reactions and feedback.
- Local component state is used for UI details like reaction popup visibility and reply icon display.
- This avoids extra boilerplate from Redux/Zustand while still providing shared state across components.

## Features

- Swipe to reply
- Long-press emoji reactions
- Single emoji reaction per message
- AI message feedback with Like/Dislike and chips
- Message sending with simulated AI response
- Auto-scroll to latest message
- Session end rating overlay

## Dependencies

- `react-native-gesture-handler`
- `react-native-reanimated`
- `react`
- `react-native`

## Notes

- Messages are stored in local state and initialized from mock data.
- AI responses are simulated randomly when the user sends a message.
- The app is designed to mimic WhatsApp-style chat behavior with bottom-aligned newest messages.
