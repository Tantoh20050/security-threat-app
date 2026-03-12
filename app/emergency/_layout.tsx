import { Stack } from 'expo-router';

export default function EmergencyLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#b71c1c' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Emergency' }} />
      <Stack.Screen name="contacts" options={{ title: 'Emergency Contacts' }} />
    </Stack>
  );
}