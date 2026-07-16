import { useColorScheme } from 'nativewind';
import { useState } from 'react';
import { Pressable, Switch, Text, View } from 'react-native';

import { Card, Screen } from '@/components/ui';

export default function SettingsScreen() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [prefs, setPrefs] = useState({ push: true, offline: true });

  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <Screen>
      <Card className="flex-row gap-3 items-center">
        <View className="rounded-full bg-primary/10 items-center justify-center" style={{ width: 52, height: 52 }}>
          <Text className="text-primary font-extrabold text-lg">KP</Text>
        </View>
        <View>
          <Text className="text-ink font-bold text-base">Karan Paigude</Text>
          <Text className="text-muted text-xs">Admin · karan@crmportal.com</Text>
        </View>
      </Card>

      <View className="gap-2">
        <Text className="text-faint text-xs font-bold uppercase mx-1">Preferences</Text>
        <Card className="p-0">
          <View className="flex-row items-center justify-between px-4 py-3.5 border-b border-divider">
            <Text className="text-ink text-sm">Push notifications</Text>
            <Switch value={prefs.push} onValueChange={() => toggle('push')} />
          </View>
          <View className="flex-row items-center justify-between px-4 py-3.5 border-b border-divider">
            <Text className="text-ink text-sm">Offline sync</Text>
            <Switch value={prefs.offline} onValueChange={() => toggle('offline')} />
          </View>
          <View className="flex-row items-center justify-between px-4 py-3.5">
            <View>
              <Text className="text-ink text-sm">Dark mode</Text>
              <Text className="text-faint text-xs">
                {colorScheme ? `Currently ${colorScheme}` : 'Following system'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={(next) => setColorScheme(next ? 'dark' : 'light')}
              trackColor={{ true: '#4F46E5', false: '#CBD5E1' }}
            />
          </View>
        </Card>
      </View>

      <Pressable className="h-12 rounded-2xl border border-danger-border bg-surface items-center justify-center">
        <Text className="text-danger font-bold">Sign out</Text>
      </Pressable>
      <Text className="text-faint text-xs text-center">CRM Portal · v1.0.0</Text>
    </Screen>
  );
}
