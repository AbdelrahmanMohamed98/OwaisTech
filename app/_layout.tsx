import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider as JotaiProvider } from 'jotai';

export default function RootLayout() {
  return (
    <JotaiProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerBackTitle: Platform.OS === 'ios' ? 'Back' : undefined,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="opportunity/[id]"
          options={{
            title: 'Opportunity Details',
            headerBackTitle: 'Back',
          }}
        />
      </Stack>
    </JotaiProvider>
  );
}
