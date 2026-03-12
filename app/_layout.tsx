import { Stack } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { AuthProvider, useAuth } from '../context/authContext';
import { ThemeProvider, useTheme } from '../context/themeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect } from 'react';

// Separate component that uses both hooks
function RootLayoutNav() {
  const { user, isLoading } = useAuth();
  const { colors } = useTheme();

  useEffect(() => {
    console.log('RootLayoutNav - User state:', user ? 'logged in' : 'logged out');
  }, [user]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!user ? (
        // User is not authenticated - show auth stack
        <Stack.Screen name="auth" options={{ headerShown: false }} />
      ) : (
        // User is authenticated - show main app stacks
        <>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="emergency" options={{ headerShown: false }} />
          <Stack.Screen name="threat" options={{ headerShown: false }} />
          <Stack.Screen name="settings" options={{ headerShown: false }} />
        </>
      )}
    </Stack>
  );
}

// Main root layout with providers properly nested
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ThemeProvider>
          <RootLayoutNav />
        </ThemeProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}