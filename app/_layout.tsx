import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { NotificationService } from '../utils/notifications';

export default function RootLayout() {
  useEffect(() => {
    NotificationService.requestPermissions();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="create"
        options={{
          presentation: 'modal',
          title: 'New Event',
          headerShown: false
        }}
      />
      <Stack.Screen
        name="event/[id]"
        options={{
          presentation: 'modal',
          title: 'Event Details',
          headerShown: false
        }}
      />
    </Stack>
  );
}