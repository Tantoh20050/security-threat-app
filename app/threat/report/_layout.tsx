import { Stack } from 'expo-router';

export default function ThreatReportLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="location" />
      <Stack.Screen name="media" />
      <Stack.Screen name="review" />
    </Stack>
  );
}