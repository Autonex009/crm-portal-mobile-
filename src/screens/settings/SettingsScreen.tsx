import React, { useState } from 'react';
import { ScrollView, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Card, CreativeThemeSwitch, Screen } from '@/components/ui';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useAuthStore } from '@/store/useAuthStore';

export default function SettingsScreen() {
  const { showToast } = useToast();
  const logout = useAuthStore((s) => s.logout);
  const [prefs, setPrefs] = useState({ push: true, offline: true, biometrics: false });

  const toggle = (key: keyof typeof prefs) => {
    try {
      Haptics.selectionAsync();
    } catch {}
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
  };

  const handleSignOut = () => {
    logout();
    showToast('Logged out of CRM session', 'info');
  };

  return (
    <Screen>
      <ScrollView className="gap-4 pb-12" showsVerticalScrollIndicator={false}>
        {/* User Hero Card */}
        <Card className="flex-row gap-3.5 items-center p-4 border border-border/70">
          <View className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-primary/20 items-center justify-center border border-primary/20">
            <Text className="text-primary font-black text-lg">KP</Text>
          </View>
          <View className="flex-1">
            <Text className="text-ink dark:text-ink font-bold text-base">Karan Paigude</Text>
            <Text className="text-muted dark:text-muted text-xs font-semibold">
              Admin & Enterprise Sales Director
            </Text>
            <Text className="text-faint dark:text-faint text-xs mt-0.5">karan@crmmobile.com</Text>
          </View>
        </Card>

        {/* Creative Theme Mode Switcher */}
        <View className="gap-2 mt-2">
          <Text className="text-faint dark:text-faint text-xs font-bold uppercase tracking-wider mx-1">
            Appearance Mode
          </Text>
          <CreativeThemeSwitch />
        </View>

        {/* Preferences Group */}
        <View className="gap-2 mt-2">
          <Text className="text-faint dark:text-faint text-xs font-bold uppercase tracking-wider mx-1">
            App Preferences
          </Text>
          <Card className="p-0 border border-border/70">
            <View className="flex-row items-center justify-between px-4 py-3.5 border-b border-border/40 dark:border-border/40">
              <View className="flex-row items-center gap-3">
                <Ionicons name="notifications-outline" size={20} color="#4F46E5" />
                <Text className="text-ink dark:text-ink text-sm font-semibold">Push Notifications</Text>
              </View>
              <Switch
                value={prefs.push}
                onValueChange={() => toggle('push')}
                trackColor={{ true: '#4F46E5', false: '#94A3B8' }}
              />
            </View>

            <View className="flex-row items-center justify-between px-4 py-3.5 border-b border-border/40 dark:border-border/40">
              <View className="flex-row items-center gap-3">
                <Ionicons name="cloud-offline-outline" size={20} color="#4F46E5" />
                <Text className="text-ink dark:text-ink text-sm font-semibold">Offline Sync Cache</Text>
              </View>
              <Switch
                value={prefs.offline}
                onValueChange={() => toggle('offline')}
                trackColor={{ true: '#4F46E5', false: '#94A3B8' }}
              />
            </View>

            <View className="flex-row items-center justify-between px-4 py-3.5">
              <View className="flex-row items-center gap-3">
                <Ionicons name="finger-print-outline" size={20} color="#4F46E5" />
                <Text className="text-ink dark:text-ink text-sm font-semibold">Biometric Lock</Text>
              </View>
              <Switch
                value={prefs.biometrics}
                onValueChange={() => toggle('biometrics')}
                trackColor={{ true: '#4F46E5', false: '#94A3B8' }}
              />
            </View>
          </Card>
        </View>

        {/* System Information */}
        <View className="gap-3 mt-4">
          <Button label="Sign Out Account" variant="danger" onPress={handleSignOut} />
          <Text className="text-faint dark:text-faint text-xs text-center font-medium">
            CRM Mobile · v1.0.0 (Build 2026.07)
          </Text>
        </View>
      </ScrollView>
    </Screen>
  );
}
