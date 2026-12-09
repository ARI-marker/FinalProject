import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import GameScreen from './screens/GameScreen';

export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <>
      <StatusBar style="light" />

      {screen === 'home' ? (
        <HomeScreen
          onPlay={() => setScreen('game')}
        />
      ) : (
        <GameScreen
          onBack={() => setScreen('home')}
        />
      )}
    </>
  );
}
