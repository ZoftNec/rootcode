import { Stack } from 'expo-router';
import React from 'react';
import { SupabaseAuthProvider } from '../contexts/SupabaseAuthContext';

export default function RootLayout() {
  return (
    <React.StrictMode>
      <SupabaseAuthProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="role-selection" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="patient-dash" options={{ headerShown: false }} />
          <Stack.Screen name="doctor-dash" options={{ headerShown: false }} />
          <Stack.Screen name="nurse-dash" options={{ headerShown: false }} />
          <Stack.Screen name="admin-dash" options={{ headerShown: false }} />
          <Stack.Screen name="appointments" options={{ headerShown: false }} />
          <Stack.Screen name="emergency" options={{ headerShown: false }} />
          <Stack.Screen name="billing" options={{ headerShown: false }} />
          <Stack.Screen name="medical-records" options={{ headerShown: false }} />
          <Stack.Screen name="medical-records-lab" options={{ headerShown: false }} />
          <Stack.Screen name="medical-records-rx" options={{ headerShown: false }} />
          <Stack.Screen name="notifications" options={{ headerShown: false }} />
          <Stack.Screen name="settings" options={{ headerShown: false }} />
          <Stack.Screen name="notification-settings" options={{ headerShown: false }} />
          <Stack.Screen name="chat-with-doctor" options={{ headerShown: false }} />
          <Stack.Screen name="patient-chat-main" options={{ headerShown: false }} />
          <Stack.Screen name="welcome" options={{ headerShown: false }} />
        </Stack>
      </SupabaseAuthProvider>
    </React.StrictMode>
  );
}
