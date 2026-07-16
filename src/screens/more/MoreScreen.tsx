import { useRouter, type Href } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Card, Screen } from '@/components/ui';
import { routes } from '@/navigation/routes';

interface MenuItem {
  label: string;
  sub: string;
  glyph: string;
  href: Href;
}

const ITEMS: MenuItem[] = [
  { label: 'Leads', sub: 'Track prospects', glyph: '↗', href: routes.leads },
  { label: 'Deals', sub: 'Manage pipeline', glyph: '✓', href: routes.deals },
  { label: 'Contacts', sub: 'People records', glyph: '☺', href: routes.contacts },
  { label: 'Companies', sub: 'Organizations', glyph: '⊞', href: routes.companies },
  { label: 'Billing', sub: 'Quotes & invoices', glyph: '₹', href: routes.billing },
  { label: 'Settings', sub: 'Profile & preferences', glyph: '⚙', href: routes.settings },
];

export default function MoreScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Card className="flex-row gap-3 items-center">
        <View className="w-13 h-13 rounded-full bg-chip items-center justify-center" style={{ width: 52, height: 52 }}>
          <Text className="text-sub font-extrabold text-lg">KP</Text>
        </View>
        <View>
          <Text className="text-ink font-bold text-base">Karan Paigude</Text>
          <Text className="text-muted text-xs">Admin · karan@crmportal.com</Text>
        </View>
      </Card>

      <Card className="p-0">
        {ITEMS.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => router.push(item.href)}
            className="flex-row items-center justify-between px-4 py-4 border-b border-divider">
            <View className="flex-row items-center gap-3">
              <View className="w-8 h-8 rounded-lg bg-chip items-center justify-center">
                <Text className="text-sub font-extrabold">{item.glyph}</Text>
              </View>
              <View>
                <Text className="text-ink font-semibold">{item.label}</Text>
                <Text className="text-faint text-xs">{item.sub}</Text>
              </View>
            </View>
            <Text className="text-faint text-lg">›</Text>
          </Pressable>
        ))}
      </Card>
    </Screen>
  );
}
