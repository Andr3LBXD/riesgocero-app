import React from 'react';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0f172a' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'RiesgoCero' }} />
      <Stack.Screen name="inspeccion" options={{ title: 'Nueva Inspección' }} />
      <Stack.Screen name="resultado" options={{ title: 'Resultado del Análisis' }} />
    </Stack>
  );
}