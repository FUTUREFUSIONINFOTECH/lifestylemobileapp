import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MD3LightTheme, PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExpoStoreProvider } from '../src/storage/appStore';
import { COLORS } from '../src/theme/colors';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: COLORS.primary,
    secondary: COLORS.mintGreen,
    background: COLORS.background,
    surface: COLORS.white,
  },
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <ExpoStoreProvider>
          <StatusBar style="dark" backgroundColor={COLORS.white} />
          <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
        </ExpoStoreProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
