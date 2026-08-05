import '@/global.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient } from '@/hooks/queryClient';
import { ToastProvider } from '@/components/ui/Toast';
import { SplashScreen } from '@/screens/auth/SplashScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { useAuthStore } from '@/store/useAuthStore';

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const isSplashVisible = useAuthStore((s) => s.isSplashVisible);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
            <ToastProvider>
              {isSplashVisible ? (
                <SplashScreen />
              ) : !isAuthenticated ? (
                <LoginScreen />
              ) : (
                <Stack
                  screenOptions={{
                    headerStyle: { backgroundColor: isDark ? '#0B0D14' : '#F6F7FB' },
                    headerShadowVisible: false,
                    headerTintColor: isDark ? '#818CF8' : '#4F46E5',
                    headerTitleStyle: {
                      fontWeight: '800',
                      color: isDark ? '#F1F5F9' : '#0F172A',
                    },
                    contentStyle: { backgroundColor: isDark ? '#0B0D14' : '#F6F7FB' },
                  }}
                >
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                  <Stack.Screen name="leads/index" options={{ title: 'Leads' }} />
                  <Stack.Screen name="leads/[id]" options={{ title: 'Lead Details' }} />
                  <Stack.Screen name="deals/index" options={{ title: 'Deals' }} />
                  <Stack.Screen name="deals/[id]" options={{ title: 'Deal Details' }} />
                  <Stack.Screen name="contacts/index" options={{ title: 'Contacts' }} />
                  <Stack.Screen name="contacts/[id]/index" options={{ title: 'Contact Details' }} />
                  <Stack.Screen name="contacts/[id]/edit" options={{ title: 'Edit Contact' }} />
                  <Stack.Screen name="companies/index" options={{ title: 'Companies' }} />
                  <Stack.Screen name="companies/[id]" options={{ title: 'Company Details' }} />
                  <Stack.Screen name="billing/[id]" options={{ title: 'Document Details' }} />
                  <Stack.Screen name="settings" options={{ title: 'Settings' }} />
                  <Stack.Screen name="(modals)" options={{ headerShown: false, presentation: 'modal' }} />
                </Stack>
              )}
              <StatusBar style={isDark ? 'light' : 'dark'} />
            </ToastProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
