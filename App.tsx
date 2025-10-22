import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { PlayerProvider } from './src/context/PlayerContext';

export default function App() {
  return (
    <PlayerProvider>
      <AppNavigator />
    </PlayerProvider>
  );
}
