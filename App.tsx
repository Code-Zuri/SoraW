import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import BottomTabs from './src/navigation/BottomTabs';

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#050505',
    card: '#161616',
    text: '#ffffff',
    border: 'transparent',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <StatusBar style="light" />
      <BottomTabs />
    </NavigationContainer>
  );
}
