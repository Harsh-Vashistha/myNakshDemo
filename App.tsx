/**
 * MyNaksh Chat Demo
 */

import React from 'react';
import ChatScreen from './src/screens/ChatScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

function App(): React.JSX.Element {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ChatScreen />
    </GestureHandlerRootView>
  );
}

export default App;
