import { Stack } from 'expo-router';

export default function ThreatLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="[id]" />
      <Stack.Screen name="report" />
    </Stack>
  );
}